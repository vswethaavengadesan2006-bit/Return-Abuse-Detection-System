package com.project.analyzer_service.config;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.jdbc.DataSourceBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

import javax.sql.DataSource;

@Configuration
public class DataSourceConfig {

    // User DB
    @Bean(name = "userDataSource")
    public DataSource userDataSource() {
        return DataSourceBuilder.create()
                .url("jdbc:mysql://host.docker.internal:3306/user_db")
                .username("root")
                .password("Vswe@2006")
                .driverClassName("com.mysql.cj.jdbc.Driver")
                .build();
    }

    @Bean(name = "userJdbcTemplate")
    public JdbcTemplate userJdbcTemplate(@Qualifier("userDataSource") DataSource ds) {
        return new JdbcTemplate(ds);
    }

    // Order DB
    @Bean(name = "orderDataSource")
    public DataSource orderDataSource() {
        return DataSourceBuilder.create()
                .url("jdbc:mysql://host.docker.internal:3306/order_db")
                .username("root")
                .password("Vswe@2006")
                .driverClassName("com.mysql.cj.jdbc.Driver")
                .build();
    }

    @Bean(name = "orderJdbcTemplate")
    public JdbcTemplate orderJdbcTemplate(@Qualifier("orderDataSource") DataSource ds) {
        return new JdbcTemplate(ds);
    }

    // Return DB
    @Bean(name = "returnDataSource")
    public DataSource returnDataSource() {
        return DataSourceBuilder.create()
                .url("jdbc:mysql://host.docker.internal:3306/return_db")
                .username("root")
                .password("Vswe@2006")
                .driverClassName("com.mysql.cj.jdbc.Driver")
                .build();
    }

    @Bean(name = "returnJdbcTemplate")
    public JdbcTemplate returnJdbcTemplate(@Qualifier("returnDataSource") DataSource ds) {
        return new JdbcTemplate(ds);
    }
}