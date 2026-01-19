FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Copy tar artifact into image
COPY artifact/app.tar /app/

# Extract tar
RUN tar -xvf app.tar && rm app.tar

EXPOSE 8080

CMD ["java", "-jar", "java-docker-poc-1.0.0.jar"]
