package com.shawnix.seeql.judge;

import com.rabbitmq.client.Channel;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

@Component
@RequiredArgsConstructor
@Slf4j
public class JudgeResultListener {
    private static final int MAX_RESULT_DELIVERY_ATTEMPTS = 5;

    private final ObjectMapper objectMapper;
    private final JudgeResultService judgeResultService;
    private final AiJudgeRequests aiJudgeRequests;
    private final ConfirmedPublisher confirmedPublisher;
    private final JudgeMetrics metrics;

    @RabbitListener(queues = "judge.result", ackMode = "MANUAL",
            autoStartup = "${app.judge.enabled:true}")
    public void receive(Message resultMessage, Channel rabbitChannel) throws Exception {
        long deliveryTag = resultMessage.getMessageProperties().getDeliveryTag();
        try {
            JudgeMessages.Result judgeResult = objectMapper.readValue(
                    resultMessage.getBody(),
                    JudgeMessages.Result.class
            );
            if (!aiJudgeRequests.complete(judgeResult)) {
                judgeResultService.apply(judgeResult); // Transaction commits before ACK.
            }
        } catch (tools.jackson.core.JacksonException | IllegalArgumentException exception) {
            metrics.resultFailure("invalid");
            log.warn("Rejecting invalid judging result", exception);
            rabbitChannel.basicReject(deliveryTag, false);
            return;
        } catch (Exception exception) {
            metrics.resultFailure("processing");
            int deliveryAttempt = ((Number) resultMessage.getMessageProperties()
                    .getHeaders()
                    .getOrDefault("judge-attempt", 0))
                    .intValue();
            if (deliveryAttempt >= MAX_RESULT_DELIVERY_ATTEMPTS) {
                rabbitChannel.basicReject(deliveryTag, false);
                return;
            }

            resultMessage.getMessageProperties().setHeader("judge-attempt", deliveryAttempt + 1);
            confirmedPublisher.send("judge.retry", "result", resultMessage);
            rabbitChannel.basicAck(deliveryTag, false);
            return;
        }

        rabbitChannel.basicAck(deliveryTag, false);
    }
}
