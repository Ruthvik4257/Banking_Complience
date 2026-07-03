@echo off
setlocal
set "SCRIPT_DIR=%~dp0"
set "JAVA_EXE=java"
if defined JAVA_HOME set "JAVA_EXE=%JAVA_HOME%\bin\java.exe"
"%JAVA_EXE%" -classpath "%SCRIPT_DIR%.mvn\wrapper\maven-wrapper.jar" "-Dmaven.multiModuleProjectDirectory=%SCRIPT_DIR:~0,-1%" org.apache.maven.wrapper.MavenWrapperMain %*
