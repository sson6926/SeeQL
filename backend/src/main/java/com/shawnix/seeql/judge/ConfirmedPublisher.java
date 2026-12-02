package com.shawnix.seeql.judge;

import lombok.RequiredArgsConstructor;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageDeliveryMode;
import org.springframework.amqp.core.MessageProperties;
import org.springframework.amqp.rabbit.connection.CorrelationData;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import java.nio.charset.StandardCharsets;

@Component
@RequiredArgsConstructor
public class ConfirmedPublisher {
    private final RabbitTemplate rabbitTemplate;

    public void send(String exchangeName, String routingKey, Message message) throws Exception {
        CorrelationData correlationData = new CorrelationData(UUID.randomUUID().toString());
        rabbitTemplate.send(exchangeName, routingKey, message, correlationData);

        var publisherConfirm = correlationData.getFuture().get(5, TimeUnit.SECONDS);
        if (!publisherConfirm.ack() || correlationData.getReturned() != null) {
            throw new IllegalStateException("Broker rejected or could not route judge message");
        }
    }

    public void publishJob(String routingKey, String payloadJson) throws Exception {
        MessageProperties messageProperties = new MessageProperties();
        messageProperties.setContentType("application/json");
        messageProperties.setDeliveryMode(MessageDeliveryMode.PERSISTENT);

        send("judge.jobs", routingKey, new Message(payloadJson.getBytes(StandardCharsets.UTF_8), messageProperties));
    }

    public void publishJob(String routingKey, String payloadJson, long correlationId) throws Exception {
        MessageProperties properties = new MessageProperties();
        properties.setContentType("application/json");
        properties.setDeliveryMode(MessageDeliveryMode.PERSISTENT);
        properties.setCorrelationId(Long.toString(correlationId));
        properties.setMessageId(Long.toString(correlationId));
        send("judge.jobs", routingKey,
                new Message(payloadJson.getBytes(StandardCharsets.UTF_8), properties));
    }
}
