# Hermetiq

Cursor plugin that connects agents to [Hermetiq](https://www.hermetiq.com/integrations?utm_source=cursor_grok_build&utm_medium=marketplace) through Hermetiq's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Inspect Bazel and Chromium/Siso build evidence from an authorized Hermetiq project to investigate failures, cache misses, and slow builds.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Hermetiq**.
3. Click **Install**, then complete the Hermetiq sign-in prompt.

Or run `/add-plugin hermetiq` in chat.

## MCP

```json
{
  "mcpServers": {
    "hermetiq": {
      "type": "http",
      "url": "https://mcp.cloud-usc1.hermetiq.io/mcp"
    }
  }
}
```

Hermetiq supports dynamic client registration over OAuth, so there is no client ID or API key to configure. Each person signs in with their own Hermetiq account.

## What agents can do

| Category | Tools |
| --- | --- |
| Setup and Account | `get_hermetiq_setup`, `health_check`, `list_my_projects`, `select_project`, `get_project`, `list_filter_values` |
| Builds and Invocations | `resolve_build_or_invocation`, `list_builds`, `get_build`, `get_build_details`, `get_build_logs`, `get_build_parallelism`, `get_build_timeseries`, `find_slow_builds`, `compare_build_configurations`, `summarize_build_history`, `summarize_project_trends`, `list_invocations`, `get_invocation`, `find_slow_invocations`, `get_invocation_insights`, `get_invocation_timeseries`, `get_invocation_trends`, `summarize_invocation_timeseries` |
| Actions and Targets | `find_actions`, `get_action_execution`, `list_targets`, `analyze_build_targets`, `get_build_target_summary`, `get_target_trend_detail`, `find_remote_actions`, `group_remote_actions`, `analyze_remote_execution`, `get_remote_action_command`, `get_remote_action_timing`, `get_remote_action_trends`, `get_change_impact`, `get_change_impact_trends`, `find_impacted_targets`, `explain_target_impact`, `check_change_coverage` |
| Cache | `find_cache_events`, `group_cache_events`, `summarize_cache_events`, `get_cache_trends`, `find_unexplained_cache_misses` |
| Trends and Tests | `get_build_metrics_trends`, `get_profile_trends`, `get_critical_path_trends`, `get_failed_action_trends`, `get_flaky_action_trends`, `analyze_rbe_trends`, `get_test_results`, `get_test_timing`, `get_test_trends` |
| Buildbarn and Infrastructure | `check_rbe_health`, `diagnose_rbe_idle_workers`, `diagnose_rbe_queue_latency`, `recommend_rbe_optimizations`, `explain_rbe_pool_config`, `get_rbe_worker`, `list_rbe_workers`, `list_worker_pools`, `get_worker_fleet_health`, `get_worker_scaling_timeline`, `get_scheduler_health`, `get_storage_health`, `get_grpc_health`, `summarize_infrastructure_health`, `get_cost_summary`, `analyze_buildbarn_storage`, `analyze_storage_config`, `get_buildbarn_config`, `get_buildbarn_config_field`, `get_buildbarn_pod_logs`, `get_buildbarn_status`, `list_buildbarn_events`, `list_buildbarn_config_roots`, `describe_buildbarn_config_type`, `search_buildbarn_config_schema`, `preview_size_class_training`, `apply_size_class_training` |
| Config Sets and Maps | `list_config_sets`, `get_config_set`, `get_config_set_history`, `save_config_set`, `diff_config_set_commits`, `list_config_maps`, `export_config_map_yaml`, `import_config_map_yaml` |
| Barn Owl Investigations | `list_barn_owl_investigations`, `get_barn_owl_investigation` |

## Docs

- Website: https://www.hermetiq.com/integrations?utm_source=cursor_grok_build&utm_medium=marketplace
- MCP server: https://mcp.cloud-usc1.hermetiq.io/mcp

Logo is the Hermetiq logo from the vendor's plugin submission.

## License

MIT
