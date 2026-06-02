# Use Eclipse Temurin JDK 17
FROM eclipse-temurin:17-jdk-jammy

# Set working directory
WORKDIR /app

# Copy the built jar into the container
COPY target/*.jar app.jar

# Expose the port your service uses
EXPOSE 8054

# Run the jar
ENTRYPOINT ["java","-jar","app.jar"]