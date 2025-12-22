FROM eclipse-temurin:23-jdk
VOLUME /tmp
ARG JAR_FILE=target/book-library-backend-1.0-SNAPSHOT.jar
COPY ${JAR_FILE} app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
