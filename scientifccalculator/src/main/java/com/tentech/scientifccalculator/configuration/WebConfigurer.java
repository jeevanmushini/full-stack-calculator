package com.tentech.scientifccalculator.configuration;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
@Configuration
public class WebConfigurer implements WebMvcConfigurer{

    public void addCorsMappings(CorsRegistry corsRegistry){
        corsRegistry
        .addMapping("/**")
        .allowedOrigins("http://localhost:5175")
        .allowedMethods("GET","POST","PUT","DELETE")
        .allowedHeaders("*");

    }
}
