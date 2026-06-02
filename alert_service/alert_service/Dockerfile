# Use Eclipse Temurin JDK 17
FROM eclipse-temurin:17-jdk-jammy

# Set working directory
WORKDIR /app

# Copy built jar into container
COPY target/*.jar app.jar

# Expose port
EXPOSE 8055

# Run the jar
ENTRYPOINT ["java","-jar","app.jar"]