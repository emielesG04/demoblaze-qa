package com.demoblaze.config;

import net.masterthought.cucumber.Configuration;
import net.masterthought.cucumber.ReportBuilder;
import net.masterthought.cucumber.presentation.PresentationMode;
import net.masterthought.cucumber.sorting.SortingMethod;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;


public final class ReportGenerator {

    private static final String JSON_INPUT_DIR  = "reports/backend";
    private static final String HTML_OUTPUT_DIR = "reports/backend/html";

    private ReportGenerator() {}

    public static void generateHtmlReport() throws IOException {
        Path inputPath = Paths.get(JSON_INPUT_DIR);
        if (!Files.exists(inputPath)) {
            System.out.println("[ReportGenerator] Directorio de JSONs no encontrado: " + JSON_INPUT_DIR);
            return;
        }

        List<String> jsonPaths = Files.walk(inputPath)
                .filter(p -> p.toString().endsWith(".json"))
                .map(Path::toString)
                .collect(Collectors.toList());

        if (jsonPaths.isEmpty()) {
            System.out.println("[ReportGenerator] No se encontraron archivos JSON para el reporte.");
            return;
        }

        File outputDir = new File(HTML_OUTPUT_DIR);
        outputDir.mkdirs();

        Configuration config = new Configuration(outputDir, "Demoblaze — API Test Report");
        config.addPresentationModes(PresentationMode.RUN_WITH_JENKINS);
        config.setSortingMethod(SortingMethod.NATURAL);
        config.setNotFailingStatuses(Collections.emptySet());

        new ReportBuilder(jsonPaths, config).generateReports();

        System.out.println("[ReportGenerator] Reporte generado en: " + outputDir.getAbsolutePath());
    }
}
