package com.shawnix.seeql.judge;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.Declarable;
import org.springframework.amqp.core.Declarables;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Configuration
public class JudgeBrokerConfig {
    @Bean
    Declarables judgeTopology() {
        List<Declarable> topologyDeclarations = new ArrayList<>();
        topologyDeclarations.add(new DirectExchange("judge.jobs", true, false));
        topologyDeclarations.add(new DirectExchange("judge.results", true, false));
        topologyDeclarations.add(new DirectExchange("judge.dead", true, false));
        topologyDeclarations.add(new DirectExchange("judge.retry", true, false));

        for (String routingKey : List.of("run.v1", "submit.v1", "result.v1")) {
            String targetExchange = routingKey.equals("result.v1") ? "judge.results" : "judge.jobs";
            String queueName = "judge." + routingKey;

            topologyDeclarations.add(QueueBuilder.durable(queueName)
                    .deadLetterExchange("judge.dead")
                    .deadLetterRoutingKey(routingKey)
                    .build());
            topologyDeclarations.add(new Binding(
                    queueName,
                    Binding.DestinationType.QUEUE,
                    targetExchange,
                    routingKey,
                    Map.of()
            ));
            topologyDeclarations.add(QueueBuilder.durable(queueName + ".dlq").build());
            topologyDeclarations.add(new Binding(
                    queueName + ".dlq",
                    Binding.DestinationType.QUEUE,
                    "judge.dead",
                    routingKey,
                    Map.of()
            ));
            topologyDeclarations.add(QueueBuilder.durable(queueName + ".retry")
                    .ttl(5_000)
                    .deadLetterExchange(targetExchange)
                    .deadLetterRoutingKey(routingKey)
                    .build());
            topologyDeclarations.add(new Binding(
                    queueName + ".retry",
                    Binding.DestinationType.QUEUE,
                    "judge.retry",
                    routingKey,
                    Map.of()
            ));
        }

        return new Declarables(topologyDeclarations);
    }
}
