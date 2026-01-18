// TerGO - Secure SSH & SFTP Desktop Client

// Modules
mod commands;
mod models;
mod db;

// Re-export commands for Tauri
use commands::{
    db::{db_get_all_hosts, db_create_host},
    ssh::ssh_connect,
    sftp::sftp_list_dir,
    keychain::keychain_save_key,
    import_export::export_to_ssh_config,
    sync::sync_connect_api,
};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            // Database commands
            db_get_all_hosts,
            db_create_host,
            // SSH commands
            ssh_connect,
            // SFTP commands
            sftp_list_dir,
            // Keychain commands
            keychain_save_key,
            // Import/Export commands
            export_to_ssh_config,
            // Sync commands
            sync_connect_api,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
