# Use Eclipse Temurin JDK 17
FROM eclipse-temurin:17-jdk-alpine

# Set working directory
WORKDIR /app

# Copy the JAR file (dest: /app/app.jar)
COPY target/*.jar app.jar

# Expose port
EXPOSE 8086

# Run the JAR file (Corrected Path: /app/app.jar)
ENTRYPOINT ["java", "-jar", "app.jar"]