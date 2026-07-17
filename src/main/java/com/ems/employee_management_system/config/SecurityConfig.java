package com.ems.employee_management_system.config;

import com.ems.employee_management_system.security.JwtAuthenticationEntryPoint;
import com.ems.employee_management_system.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

/**
 * Central Spring Security configuration: stateless JWT authentication,
 * role based authorization rules and CORS/CSRF setup.
 */
@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationEntryPoint unauthorizedHandler;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    private static final String[] PUBLIC_ENDPOINTS = {
            "/api/auth/**",
            "/swagger-ui/**",
            "/swagger-ui.html",
            "/api-docs/**",
            "/v3/api-docs/**",
            "/uploads/**",
            "/",
            "/index.html",
            "/login.html",
            "/css/**",
            "/js/**",
            "/*.html",
            "/favicon.ico"
    };

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .exceptionHandling(ex -> ex.authenticationEntryPoint(unauthorizedHandler))
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(PUBLIC_ENDPOINTS).permitAll()
                        .requestMatchers("/api/departments/**").hasAnyRole("ADMIN", "HR")
                        .requestMatchers("/api/employees/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/payroll/run", "/api/payroll/export/**").hasAnyRole("ADMIN", "HR")
                        .requestMatchers("/api/payroll/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/leaves/pending").hasAnyRole("ADMIN", "HR")
                        .requestMatchers("/api/leaves/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/attendance/today", "/api/attendance/employee/**").hasAnyRole("ADMIN", "HR")
                        .requestMatchers("/api/attendance/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/performance/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/projects/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/tasks/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/documents/**").hasAnyRole("ADMIN", "HR", "EMPLOYEE")
                        .requestMatchers("/api/dashboard/**", "/api/reports/**").hasAnyRole("ADMIN", "HR")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }


    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(List.of("*"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
