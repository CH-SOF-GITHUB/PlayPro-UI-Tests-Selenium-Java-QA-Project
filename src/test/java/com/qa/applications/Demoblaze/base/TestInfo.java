package com.qa.applications.Demoblaze.base;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Métadonnées de test utilisées pour enrichir le rapport Excel.
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface TestInfo {
    String application() default "Demoblaze";
    String testType() default "Fonctionnel";
    String description() default "";
    String steps() default "";
}
