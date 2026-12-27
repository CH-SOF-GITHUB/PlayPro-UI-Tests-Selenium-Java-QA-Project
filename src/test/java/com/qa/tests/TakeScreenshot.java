package com.qa.tests;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class TakeScreenshot {

    public String takeTestScreenshot(WebDriver driver, String testName) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String fileName = testName + "_" + timestamp + ".png";

        // Chemin vers le dossier "captures" de votre package Demoblaze
        Path destinationDir = Paths.get("src/test/java/com/qa/captures_of_tests");
        Path destinationFile = destinationDir.resolve(toSafeFileName(fileName));

        try {
            Files.createDirectories(destinationDir);
            File sourceFile = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            Files.copy(sourceFile.toPath(), destinationFile, StandardCopyOption.REPLACE_EXISTING);
            System.out.println("Capture enregistrée : " + destinationFile);
            return destinationFile.toString();
        } catch (IOException e) {
            System.err.println("Erreur lors de la capture d'écran : " + e.getMessage());
            return null;
        }
    }

    private static String toSafeFileName(String testName) {
        String name = testName.replaceAll("[^a-zA-Z0-9._-]", "_");
        return name.length() > 80 ? name.substring(0, 80) : name;
    }
}
