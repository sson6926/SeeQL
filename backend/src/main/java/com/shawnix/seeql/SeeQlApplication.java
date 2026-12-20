package com.shawnix.seeql;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import java.time.ZoneId;
import java.util.TimeZone;

@SpringBootApplication
public class SeeQlApplication {

    public static void main(String[] args) {
        SpringApplication application = new SpringApplication(SeeQlApplication.class);
        application.addInitializers(context -> {
            String zone = context.getEnvironment().getProperty("app.time-zone", "Asia/Ho_Chi_Minh");
            TimeZone.setDefault(TimeZone.getTimeZone(ZoneId.of(zone)));
        });
        application.run(args);
    }

}
