package com.nic.LoginForm.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf().disable() // API endpoints ke liye CSRF disable
                .authorizeHttpRequests(authz -> authz
                        .requestMatchers("/api/**", "/login.html", "/register.html", "/",
                                "/static/**", "/css/**", "/js/**", "/images/**",
                                "/favicon.ico", "/*.html", "/error").permitAll() // Public endpoints
                        .anyRequest().authenticated()
                )
                .formLogin().disable() // Default Spring login form disable
                .httpBasic().disable() // Basic auth disable
                .headers(headers -> headers.frameOptions().deny());

        return http.build();
    }
}