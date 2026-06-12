/**
 * bingo-desk Tauri 2 入口
 *
 * 阶段：M0 脚手架。
 * 当前仅注册插件 + 暴露 placeholder 命令，证明端到端 IPC 通道可用。
 *
 * 后续阶段（dev 负责）：
 * - M1：sidecar 进程管理（Node.js SEA 二进制 spawn + healthcheck + 优雅关闭）
 * - M1：环境检测器（Node/Python 版本、端口占用、磁盘空间）
 * - M1：IPC 路由层（将前端 invoke 转发到 sidecar HTTP）
 * - M2：sidecar 崩溃恢复（SIGTERM → 5s → SIGKILL + 启动期清理残留）
 * - M3：Stronghold 加密 API Key
 * - M3：自动更新（tauri-plugin-updater）
 *
 * 命令名常量定义在 packages/shared/src/api-contracts.ts TauriCommands，
 * 新增/修改命令时**两边同步**。
 */

use serde::Serialize;
use tauri::Manager;

#[derive(Debug, Serialize)]
struct AppInfo {
    name: &'static str,
    version: &'static str,
    mode: &'static str,
}

// ===== Engine lifecycle（占位） =====

#[tauri::command]
async fn engine_start(_app: tauri::AppHandle) -> Result<String, String> {
    // TODO(M1): spawn Node.js sidecar
    //   1. 检测 Node.js 路径（which/where）
    //   2. spawn sidecar 进程（capture stdout/stderr）
    //   3. 轮询 healthcheck 端点（默认 127.0.0.1:9867/health）
    //   4. 返回 engine status
    log::info!("[engine_start] placeholder — sidecar 启动逻辑 M1 阶段实现");
    Ok("engine_start placeholder (M1)".into())
}

#[tauri::command]
async fn engine_stop(_app: tauri::AppHandle) -> Result<String, String> {
    // TODO(M1): SIGTERM → 等待 5s → SIGKILL
    log::info!("[engine_stop] placeholder — sidecar 关闭逻辑 M1 阶段实现");
    Ok("engine_stop placeholder (M1)".into())
}

#[tauri::command]
async fn engine_status() -> Result<&'static str, String> {
    // TODO(M1): 读取 sidecar 实际状态
    Ok("not_started")
}

#[tauri::command]
async fn engine_health() -> Result<serde_json::Value, String> {
    // TODO(M1): 转发到 sidecar /health 端点
    Ok(serde_json::json!({
        "status": "ok",
        "version": env!("CARGO_PKG_VERSION"),
        "uptime_seconds": 0,
        "checks": {}
    }))
}

// ===== Project / Template / Run（占位） =====
//
// M1 阶段补完：转发到 sidecar HTTP，保持与 ApiAdapter 接口一致。
// 当前仅返回空结果/501，证明 invoke 通道畅通。

#[tauri::command]
async fn project_list() -> Result<serde_json::Value, String> {
    // TODO(M1): 转发到 sidecar
    Ok(serde_json::json!({ "items": [], "total": 0, "page": 1, "page_size": 50 }))
}

#[tauri::command]
async fn template_list() -> Result<serde_json::Value, String> {
    // TODO(M1): 转发到 sidecar
    Ok(serde_json::json!([]))
}

#[tauri::command]
async fn run_list() -> Result<serde_json::Value, String> {
    // TODO(M1): 转发到 sidecar
    Ok(serde_json::json!([]))
}

#[tauri::command]
async fn get_app_info() -> Result<AppInfo, String> {
    Ok(AppInfo {
        name: env!("CARGO_PKG_NAME"),
        version: env!("CARGO_PKG_VERSION"),
        mode: "local",
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_store::init())
        .setup(|app| {
            #[cfg(debug_assertions)]
            {
                let window = app.get_webview_window("main").unwrap();
                window.open_devtools();
            }
            let _ = app; // suppress unused warning in release
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_app_info,
            // Engine
            engine_start,
            engine_stop,
            engine_status,
            engine_health,
            // Project
            project_list,
            // Template
            template_list,
            // Run
            run_list,
        ])
        .run(tauri::generate_context!())
        .expect("error while running bingo-desk application");
}
