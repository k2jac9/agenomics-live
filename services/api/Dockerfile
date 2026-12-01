FROM rust:1.85-slim AS builder
WORKDIR /app
COPY Cargo.toml ./
COPY src ./src
RUN cargo build --release

FROM debian:bookworm-slim
RUN useradd --system --uid 10001 app
COPY --from=builder /app/target/release/agenomics-live-api /usr/local/bin/agenomics-live-api
USER 10001
ENV PORT=8080
EXPOSE 8080
CMD ["agenomics-live-api"]
