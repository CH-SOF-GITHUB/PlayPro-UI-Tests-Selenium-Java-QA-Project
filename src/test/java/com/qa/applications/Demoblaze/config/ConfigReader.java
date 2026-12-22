package com.qa.applications.Demoblaze.config;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.json.simple.parser.ParseException;

import java.io.FileReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.Reader;
import java.util.Properties;

/**
 * Lecture du fichier config/demoblaze.properties (classpath).
 */
public class ConfigReader {
    private static final String CONFIG_FILE = "demoblaze.properties";

    private final Properties properties = new Properties();

    public ConfigReader() {
        try (InputStream input = getClass().getClassLoader().getResourceAsStream(CONFIG_FILE)) {
            if (input == null) {
                throw new IllegalStateException("Fichier de configuration introuvable : " + CONFIG_FILE);
            }
            properties.load(input);
        } catch (IOException e) {
            throw new IllegalStateException("Impossible de lire " + CONFIG_FILE, e);
        }
    }

    public String getProperty(String key) {
        return properties.getProperty(key);
    }

    public String getBaseUrl() {
        String url = getProperty("base.url");
        if (url == null || url.isBlank()) {
            throw new IllegalStateException("Propriete 'base.url' absente de " + CONFIG_FILE);
        }
        return url.trim();
    }

    /**
     * Valeur de l'attente implicite en secondes (0 par defaut).
     */
    public long getImplicitWaitSeconds() {
        String value = properties.getProperty("timeout.implicit.seconds", "0");
        return Long.parseLong(value.trim());
    }

    /**
     * Le fichier contient un tableau de produits : on le place sous la cle
     * "products" d'un JSONObject pour conserver le type attendu par les tests.
     */
    public JSONObject loadJsonFile() {
        JSONParser parser = new JSONParser();
        try (Reader reader = new FileReader("src/test/java/com/qa/applications/Demoblaze/tests/demoblaze_products.json")) {
            JSONArray products = (JSONArray) parser.parse(reader);
            JSONObject wrapper = new JSONObject();
            wrapper.put("products", products);
            return wrapper;
        } catch (IOException | ParseException e) {
            throw new IllegalStateException("Impossible de lire demoblaze_products.json", e);
        }
    }

    public JSONObject loadJsonFile2() {
        JSONParser parser = new JSONParser();
        try (Reader reader = new FileReader("src/test/java/com/qa/applications/Demoblaze/tests/demoblaze_products_next.json")) {
            JSONArray products = (JSONArray) parser.parse(reader);
            JSONObject wrapper = new JSONObject();
            wrapper.put("products", products);
            return wrapper;
        } catch (IOException | ParseException e) {
            throw new IllegalStateException("Impossible de lire demoblaze_products_next.json", e);
        }
    }

    public JSONObject loadJsonFile3() {
        JSONParser parser = new JSONParser();
        try (Reader reader = new FileReader("src/test/java/com/qa/applications/Demoblaze/tests/demoblaze_phones.json")) {
            JSONArray products = (JSONArray) parser.parse(reader);
            JSONObject wrapper = new JSONObject();
            wrapper.put("products", products);
            return wrapper;
        } catch (IOException | ParseException e) {
            throw new IllegalStateException("Impossible de lire demoblaze_products_next.json", e);
        }
    }

    public JSONObject loadJsonFile4() {
        JSONParser parser = new JSONParser();
        try (Reader reader = new FileReader("src/test/java/com/qa/applications/Demoblaze/tests/demoblaze_laptops.json")) {
            JSONArray products = (JSONArray) parser.parse(reader);
            JSONObject wrapper = new JSONObject();
            wrapper.put("products", products);
            return wrapper;
        } catch (IOException | ParseException e) {
            throw new IllegalStateException("Impossible de lire demoblaze_products_next.json", e);
        }
    }

    public JSONObject loadJsonFile5() {
        JSONParser parser = new JSONParser();
        try (Reader reader = new FileReader("src/test/java/com/qa/applications/Demoblaze/tests/demoblaze_monitors.json")) {
            JSONArray products = (JSONArray) parser.parse(reader);
            JSONObject wrapper = new JSONObject();
            wrapper.put("products", products);
            return wrapper;
        } catch (IOException | ParseException e) {
            throw new IllegalStateException("Impossible de lire demoblaze_products_next.json", e);
        }
    }
}
