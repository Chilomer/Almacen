@echo off
echo Configurando Java 8 y Gradle 4.10.3 para Ionic...
set "JAVA_HOME=C:\Program Files\Java\jdk1.8.0_202"
set "GRADLE_HOME=C:\Program Files\gradle-4.10.3"
set "PATH=%JAVA_HOME%\bin;%GRADLE_HOME%\bin;%PATH%"
set GRADLE_OPTS="-Dorg.gradle.java.home=C:\Program Files\Java\jdk1.8.0_202"

java -version
echo.
echo Java 8 y Gradle 4.10.3 configurados correctamente.
echo.
cmd /k
