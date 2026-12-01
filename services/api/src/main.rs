use axum::{routing::get, Json, Router};
use serde::Serialize;
use std::{env, net::SocketAddr};
use tower_http::trace::TraceLayer;

#[derive(Serialize)]
struct Health {
    status: &'static str,
    service: &'static str,
}

#[derive(Serialize)]
struct DemoStatus {
    mode: &'static str,
    settlement: &'static str,
    note: &'static str,
}

async fn health() -> Json<Health> {
    Json(Health {
        status: "ok",
        service: "agenomics-live-api",
    })
}

async fn demo_status() -> Json<DemoStatus> {
    Json(DemoStatus {
        mode: "sandbox",
        settlement: "simulated",
        note: "No real funds or on-chain transactions are used by this demo.",
    })
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/healthz", get(health))
        .route("/v1/demo/status", get(demo_status))
        .layer(TraceLayer::new_for_http());

    let port = env::var("PORT")
        .ok()
        .and_then(|p| p.parse().ok())
        .unwrap_or(8080);
    let addr = SocketAddr::from(([0, 0, 0, 0], port));
    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("bind API listener");
    axum::serve(listener, app).await.expect("serve API");
}
