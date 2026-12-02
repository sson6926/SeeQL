package com.shawnix.seeql.judge;

import com.shawnix.seeql.enums.SqlDialect;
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

        // Result queue (shared by all dialect workers)
        setupQueuePipeline(topologyDeclarations, "judge.results", "result", "judge.result");

        // Dialect-specific job queues (e.g. judge.run.mysql, judge.submit.mssql)
        for (SqlDialect dialect : SqlDialect.values()) {
            String dialectSuffix = dialect.name().toLowerCase();
            for (String kind : List.of("run", "submit")) {
                String routingKey = kind + "." + dialectSuffix;
                String queueName = "judge." + kind + "." + dialectSuffix;
                setupQueuePipeline(topologyDeclarations, "judge.jobs", routingKey, queueName);
            }
        }

        return new Declarables(topologyDeclarations);
    }

    private void setupQueuePipeline(List<Declarable> topology, String exchange, String routingKey, String queueName) {
        topology.add(QueueBuilder.durable(queueName)
                .deadLetterExchange("judge.dead")
                .deadLetterRoutingKey(routingKey)
                .build());
        topology.add(new Binding(
                queueName,
                Binding.DestinationType.QUEUE,
                exchange,
                routingKey,
                Map.of()
        ));
        topology.add(QueueBuilder.durable(queueName + ".dlq").build());
        topology.add(new Binding(
                queueName + ".dlq",
                Binding.DestinationType.QUEUE,
                "judge.dead",
                routingKey,
                Map.of()
        ));
        topology.add(QueueBuilder.durable(queueName + ".retry")
                .ttl(5_000)
                .deadLetterExchange(exchange)
                .deadLetterRoutingKey(routingKey)
                .build());
        topology.add(new Binding(
                queueName + ".retry",
                Binding.DestinationType.QUEUE,
                "judge.retry",
                routingKey,
                Map.of()
        ));
    }
}
