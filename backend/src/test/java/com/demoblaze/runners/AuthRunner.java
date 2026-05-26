package com.demoblaze.runners;

import com.demoblaze.config.ReportGenerator;
import com.intuit.karate.Results;
import com.intuit.karate.Runner;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

@DisplayName("Demoblaze — Auth API Test Suite")
class AuthRunner {

    @Test
    @DisplayName("Signup API — Todos los escenarios")
    void signupTests() {
        Results results = Runner.path("classpath:features/auth/signup").parallel(1);
        assertEquals(0, results.getFailCount(), results.getErrorMessages());
    }

    @Test
    @DisplayName("Login API — Todos los escenarios")
    void loginTests() {
        Results results = Runner.path("classpath:features/auth/login").parallel(1);
        assertEquals(0, results.getFailCount(), results.getErrorMessages());
    }

    @Test
    @DisplayName("Auth API — Ejecución paralela + generación de reporte")
    void runAllInParallel() throws Exception {
        Results results = Runner
                .path("classpath:features/auth")
                .tags("~@ignore")
                .outputCucumberJson(true)
                .reportDir("reports/backend")
                .parallel(2);

        ReportGenerator.generateHtmlReport();

        assertEquals(
            0,
            results.getFailCount(),
            "Escenarios fallidos:\n" + results.getErrorMessages()
        );
    }
}
