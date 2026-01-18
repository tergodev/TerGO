// Placeholder for SFTP commands

#[tauri::command]
pub async fn sftp_list_dir(session_id: String, path: String) -> Result<Vec<String>, String> {
    // TODO: Implement SFTP list directory
    Ok(vec![])
}
