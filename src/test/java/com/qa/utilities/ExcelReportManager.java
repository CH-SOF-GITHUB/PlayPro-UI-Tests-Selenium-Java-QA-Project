package com.qa.utilities;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;


public class ExcelReportManager {
    private static final List<Object[]> testResults = new ArrayList<>();
    private static final String REPORT_DIR = "src/test/java/com/qa/global_reports";

    // Enregistre le résultat d'un test en mémoire
    public static synchronized void addResult(String className, String testName, String status, long durationMs, String errorMessage, String screenshotPath) {
        addResult("Demoblaze", "-", "-", "-", className, testName, status, durationMs, errorMessage, screenshotPath);
    }

    // Enregistre le résultat d'un test en mémoire (avec métadonnées)
    public static synchronized void addResult(String application, String testType, String description, String steps,
                                              String className, String testName, String status, long durationMs,
                                              String errorMessage, String screenshotPath) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        testResults.add(new Object[]{
                timestamp,
                application != null && !application.isBlank() ? application : "-",
                testType != null && !testType.isBlank() ? testType : "-",
                className,
                testName,
                description != null && !description.isBlank() ? description : "-",
                steps != null && !steps.isBlank() ? steps : "-",
                status,
                durationMs + " ms",
                errorMessage != null ? errorMessage : "-",
                screenshotPath != null ? screenshotPath : "-"
        });
    }

    // Génère le fichier .xlsx final
    public static synchronized void generateExcelReport() {
        if (testResults.isEmpty()) return;
        List<Object[]> snapshot = new ArrayList<>(testResults);
        testResults.clear();

        String fileTimestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        Path dirPath = Paths.get(REPORT_DIR);
        Path filePath = dirPath.resolve("Demoblaze_Test_Report_" + fileTimestamp + ".xlsx");

        try (Workbook workbook = new XSSFWorkbook()) {
            Files.createDirectories(dirPath);
            Sheet sheet = workbook.createSheet("Execution Report");

            // Style En-tête
            CellStyle headerStyle = workbook.createCellStyle();
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(IndexedColors.DARK_BLUE.getIndex());
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Style PASSED (Vert)
            CellStyle passStyle = workbook.createCellStyle();
            passStyle.setFillForegroundColor(IndexedColors.LIGHT_GREEN.getIndex());
            passStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Style FAILED (Rouge/Rose)
            CellStyle failStyle = workbook.createCellStyle();
            failStyle.setFillForegroundColor(IndexedColors.ROSE.getIndex());
            failStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Création de la ligne d'en-tête
            String[] columns = {"Date / Heure", "Application", "Type de test", "Classe de Test", "Nom du Test", "Description", "Étapes de test", "Statut", "Durée", "Message d'Erreur", "Capture d'Écran"};
            Row headerRow = sheet.createRow(0);
            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                cell.setCellStyle(headerStyle);
            }

            // Remplissage des lignes de résultats
            int rowNum = 1;
            for (Object[] rowData : snapshot) {
                Row row = sheet.createRow(rowNum++);
                for (int col = 0; col < rowData.length; col++) {
                    Cell cell = row.createCell(col);
                    String value = String.valueOf(rowData[col]);
                    cell.setCellValue(value);

                    if (col == 7) { // Colonne Statut
                        cell.setCellStyle("PASSED".equals(value) ? passStyle : failStyle);
                    }
                }
            }

            // Ajustement automatique de la largeur des colonnes
            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }

            try (FileOutputStream fos = new FileOutputStream(filePath.toFile())) {
                workbook.write(fos);
                System.out.println("Rapport Excel généré avec succès : " + filePath);
            }

        } catch (IOException e) {
            System.err.println("Erreur lors de la création du rapport Excel : " + e.getMessage());
        }
    }
}
