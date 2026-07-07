export const squads = [
  {
    squad: "Server Foundation",
    jira: "Server Foundation",
    bundle_primary: "mce-operator-bundle",
    color: "#6b4fbb",
    colorLight: "#f4f0ff",
    components: [
      { name: "addon-manager", konflux: "addon-manager-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/ocm" },
      { name: "cluster-proxy-addon", konflux: "cluster-proxy-addon-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-proxy-addon" },
      { name: "cluster-proxy", konflux: "cluster-proxy-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-proxy" },
      { name: "cluster-permission", konflux: "cluster-permission-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-permission" },
      { name: "acm-cluster-permission", konflux: "cluster-permission-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/cluster-permission" },
      { name: "clusterlifecycle-state-metrics", konflux: "clusterlifecycle-state-metrics-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/clusterlifecycle-state-metrics" },
      { name: "managed-serviceaccount", konflux: "managed-serviceaccount-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/managed-serviceaccount" },
      { name: "managedcluster-import-controller", konflux: "managedcluster-import-controller-addon-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/managedcluster-import-controller" },
      { name: "multicloud-manager", konflux: "multicloud-manager-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/multicloud-operators-foundation" },
      { name: "placement", konflux: "placement-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/ocm" },
      { name: "registration", konflux: "registration-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/ocm" },
      { name: "registration-operator", konflux: "registration-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/ocm" },
      { name: "work", konflux: "work-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/ocm" },
      { name: "klusterlet-addon-controller", konflux: "klusterlet-addon-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/klusterlet-addon-controller" },
    ]
  },
  {
    squad: "Maestro",
    jira: "Maestro",
    color: "#108548",
    colorLight: "#ecf4ee",
    components: [
      { name: "cloudevents-conductor", konflux: "cloudevents-conductor-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cloudevents-conductor" },
      { name: "maestro", konflux: "maestro-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/maestro" },
    ]
  },
  {
    squad: "Install",
    jira: "Installer",
    color: "#c17d10",
    colorLight: "#fdf1dd",
    components: [
      { name: "backplane-must-gather", konflux: "backplane-must-gather-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/backplane-must-gather" },
      { name: "backplane-operator", konflux: "backplane-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/backplane-operator" },
      { name: "discovery-operator", konflux: "discovery-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/discovery" },
      { name: "mce-operator-bundle", konflux: "mce-operator-bundle-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/mce-operator-bundle" },
      { name: "acm-operator-bundle", konflux: "acm-operator-bundle-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/acm-operator-bundle" },
      { name: "multiclusterhub-operator", konflux: "multiclusterhub-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multiclusterhub-operator" },
    ]
  },
  {
    squad: "Hypershift",
    jira: "HyperShift",
    color: "#1f75cb",
    colorLight: "#e9f0fb",
    components: [
      { name: "cluster-api-provider-agent", konflux: "cluster-api-provider-agent-mce", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/cluster-api-provider-agent" },
      { name: "cluster-api-provider-kubevirt", konflux: "cluster-api-provider-kubevirt-mce", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/cluster-api-provider-kubevirt" },
      { name: "hypershift-addon-operator", konflux: "hypershift-addon-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/hypershift-addon-operator" },
      { name: "hypershift-cli", konflux: "hypershift-cli-mce", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/hypershift" },
      { name: "hypershift-release", konflux: "hypershift-release-mce", bundle: null, repo: null },
      { name: "cluster-api-provider-azure", konflux: "cluster-api-provider-azure", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-api-provider-azure" },
    ]
  },
  {
    squad: "CAPA",
    jira: "CAPA",
    color: "#6b4fbb",
    colorLight: "#f4f0ff",
    components: [
      { name: "cluster-api", konflux: "cluster-api", bundle: "mce-operator-bundle", repo: null },
      { name: "cluster-api-provider-aws", konflux: "cluster-api-provider-aws-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-api-provider-aws" },
      { name: "cluster-api-webhook-config", konflux: "cluster-api-webhook-config-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-api-installer" },
      { name: "ose-cluster-api-rhel9", konflux: "ose-cluster-api-rhel9", bundle: "mce-operator-bundle", repo: "https://github.com/kubernetes-sigs/cluster-api" },
      { name: "ose-aws-cluster-api-controllers-rhel9", konflux: "ose-aws-cluster-api-controllers-rhel9", bundle: "mce-operator-bundle", repo: "https://github.com/kubernetes-sigs/cluster-api-provider-aws" },
      { name: "ose-baremetal-cluster-api-controllers-rhel9", konflux: "ose-baremetal-cluster-api-controllers-rhel9", bundle: null, repo: null },
      { name: "azure-service-operator", konflux: "azure-service-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/azure-service-operator" },
    ]
  },
  {
    squad: "Assisted Installer",
    jira: "Infrastructure Operator",
    color: "#dd2b0e",
    colorLight: "#fdd4cd",
    components: [
      { name: "cluster-api-provider-openshift-assisted-bootstrap", konflux: "cluster-api-provider-openshift-assisted-bootstrap-mce", bundle: "mce-operator-bundle", repo: null },
      { name: "cluster-api-provider-openshift-assisted-control-plane", konflux: "cluster-api-provider-openshift-assisted-control-plane-mce", bundle: "mce-operator-bundle", repo: null },
      { name: "assisted-image-service", konflux: "assisted-image-service", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-image-service" },
      { name: "assisted-installer", konflux: "assisted-installer", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-installer" },
      { name: "assisted-installer-agent", konflux: "assisted-installer-agent", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-installer-agent" },
      { name: "assisted-installer-controller", konflux: "assisted-installer-controller", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-installer" },
      { name: "assisted-service-8", konflux: "assisted-service-8", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-service" },
      { name: "assisted-service-9", konflux: "assisted-service-9", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/assisted-service" },
      { name: "postgresql-12", konflux: "postgresql-12", bundle: "mce-operator-bundle", repo: null },
    ]
  },
  {
    squad: "Cluster Lifecycle",
    jira: "Cluster Lifecycle",
    color: "#108548",
    colorLight: "#ecf4ee",
    components: [
      { name: "cluster-curator-controller", konflux: "cluster-curator-controller-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-curator-controller" },
      { name: "cluster-image-set-controller", konflux: "cluster-image-set-controller-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/cluster-image-set-controller" },
      { name: "clusterclaims-controller", konflux: "clusterclaims-controller-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/clusterclaims-controller" },
      { name: "provider-credential-controller", konflux: "provider-credential-controller-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/provider-credential-controller" },
      { name: "hypershift-operator", konflux: "hypershift-operator", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/hypershift" },
    ]
  },
  {
    squad: "Console",
    jira: "Console",
    color: "#1f75cb",
    colorLight: "#e9f0fb",
    components: [
      { name: "console-mce", konflux: "console-mce-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/console" },
      { name: "console", konflux: "console-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/console" },
    ]
  },
  {
    squad: "Hive",
    jira: "Hive",
    color: "#89888d",
    colorLight: "#f4f5f7",
    components: [
      { name: "hive", konflux: "hive-mce", bundle: null, repo: null },
      { name: "openshift-hive", konflux: "openshift-hive", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/hive" },
    ]
  },
  {
    squad: "IBIO",
    jira: "Image Based Install Operator",
    color: "#c17d10",
    colorLight: "#fdf1dd",
    components: [
      { name: "image-based-install-operator", konflux: "image-based-install-operator-mce", bundle: "mce-operator-bundle", repo: "https://github.com/openshift/image-based-install-operator" },
    ]
  },
  {
    squad: "GRC",
    jira: "GRC",
    color: "#dd2b0e",
    colorLight: "#fdd4cd",
    components: [
      { name: "acm-cli", konflux: "acm-cli-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/acm-cli" },
      { name: "cert-policy-controller", konflux: "cert-policy-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/cert-policy-controller" },
      { name: "config-policy-controller", konflux: "config-policy-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/config-policy-controller" },
      { name: "governance-policy-addon-controller", konflux: "governance-policy-addon-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/governance-policy-addon-controller" },
      { name: "governance-policy-framework-addon", konflux: "governance-policy-framework-addon-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/governance-policy-framework-addon" },
      { name: "governance-policy-propagator", konflux: "governance-policy-propagator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/governance-policy-propagator" },
      { name: "must-gather", konflux: "must-gather-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/must-gather" },
      { name: "gatekeeper", konflux: "gatekeeper", bundle: "gatekeeper-operator-bundle", repo: "https://github.com/stolostron/gatekeeper" },
      { name: "gatekeeper-operator", konflux: "gatekeeper-operator", bundle: "gatekeeper-operator-bundle", repo: "https://github.com/stolostron/gatekeeper-operator" },
    ]
  },
  {
    squad: "Business Continuity",
    jira: "Business Continuity",
    color: "#6b4fbb",
    colorLight: "#f4f0ff",
    components: [
      { name: "cluster-backup-operator", konflux: "cluster-backup-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/cluster-backup-operator" },
      { name: "volsync-addon-controller", konflux: "volsync-addon-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/volsync-addon-controller" },
      { name: "volsync", konflux: "volsync", bundle: "volsync-operator-bundle", repo: "https://github.com/backube/volsync" },
      { name: "volsync-operator-bundle", konflux: "volsync", bundle: "volsync-operator-bundle", repo: "https://github.com/backube/volsync" },
    ]
  },
  {
    squad: "Application Lifecycle",
    jira: "Application Lifecycle",
    color: "#108548",
    colorLight: "#ecf4ee",
    components: [
      { name: "multicloud-integrations", konflux: "multicloud-integrations-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicloud-integrations" },
      { name: "multicluster-operators-application", konflux: "multicluster-operators-application-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicloud-operators-application" },
      { name: "multicluster-operators-channel", konflux: "multicluster-operators-channel-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicloud-operators-channel" },
      { name: "multicluster-operators-subscription", konflux: "multicluster-operators-subscription-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicloud-operators-subscription" },
    ]
  },
  {
    squad: "Observability",
    jira: "Observability",
    color: "#1f75cb",
    colorLight: "#e9f0fb",
    components: [
      { name: "endpoint-monitoring-operator", konflux: "endpoint-monitoring-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-operator" },
      { name: "grafana", konflux: "grafana-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/grafana" },
      { name: "grafana-dashboard-loader", konflux: "grafana-dashboard-loader-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-operator" },
      { name: "kube-rbac-proxy", konflux: "kube-rbac-proxy-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/kube-rbac-proxy" },
      { name: "kube-state-metrics", konflux: "kube-state-metrics-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/kube-state-metrics" },
      { name: "memcached-exporter", konflux: "memcached-exporter-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/memcached_exporter" },
      { name: "multicluster-observability-operator", konflux: "multicluster-observability-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-operator" },
      { name: "multicluster-observability-addon", konflux: "multicluster-observability-addon-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-addon" },
      { name: "metrics-collector", konflux: "metrics-collector-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-operator" },
      { name: "node-exporter", konflux: "node-exporter-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/node-exporter" },
      { name: "obo-prometheus-operator", konflux: "obo-prometheus-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/obo-prometheus-operator" },
      { name: "observatorium", konflux: "observatorium-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/observatorium" },
      { name: "observatorium-operator", konflux: "observatorium-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/observatorium-operator" },
      { name: "prometheus", konflux: "prometheus-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/prometheus" },
      { name: "prometheus-alertmanager", konflux: "prometheus-alertmanager-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/prometheus-alertmanager" },
      { name: "prometheus-config-reloader", konflux: "prometheus-config-reloader-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/prometheus" },
      { name: "prometheus-operator", konflux: "prometheus-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/prometheus-operator" },
      { name: "rbac-query-proxy", konflux: "rbac-query-proxy-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-observability-operator" },
      { name: "thanos", konflux: "thanos-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/thanos" },
      { name: "thanos-receive-controller", konflux: "thanos-receive-controller-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/thanos-receive-controller" },
      { name: "configmap-reloader", konflux: "configmap-reloader", bundle: "acm-operator-bundle", repo: "https://github.com/openshift/configmap-reload" },
      { name: "memcached", konflux: "memcached", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/memcached" },
      { name: "kube-rbac-proxy-mce", konflux: "kube-rbac-proxy-mce", bundle: "mce-operator-bundle", repo: "https://github.com/stolostron/kube-rbac-proxy" },
    ]
  },
  {
    squad: "Search",
    jira: "Search",
    color: "#c17d10",
    colorLight: "#fdf1dd",
    components: [
      { name: "insights-client", konflux: "insights-client-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/insights-client" },
      { name: "insights-metrics", konflux: "insights-metrics-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/insights-metrics" },
      { name: "search-collector", konflux: "search-collector-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/search-collector" },
      { name: "search-indexer", konflux: "search-indexer-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/search-indexer" },
      { name: "search-v2-api", konflux: "search-v2-api-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/search-v2-api" },
      { name: "search-v2-operator", konflux: "search-v2-operator-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/search-v2-operator" },
      { name: "postgresql-16", konflux: "postgresql-16", bundle: null, repo: null },
    ]
  },
  {
    squad: "Virtualization",
    jira: "Container Native Virtualization",
    color: "#dd2b0e",
    colorLight: "#fdd4cd",
    components: [
      { name: "multicluster-role-assignment", konflux: "multicluster-role-assignment-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/multicluster-role-assignment" },
      { name: "mtv-integrations", konflux: "mtv-integrations-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/mtv-integrations" },
    ]
  },
  {
    squad: "Siteconfig",
    jira: "SiteConfig Operator",
    color: "#6b4fbb",
    colorLight: "#f4f0ff",
    components: [
      { name: "siteconfig", konflux: "siteconfig-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/siteconfig" },
      { name: "siteconfig-operator", konflux: "siteconfig-operator", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/siteconfig" },
    ]
  },
  {
    squad: "Multicluster Networking",
    jira: "Multicluster Networking",
    color: "#108548",
    colorLight: "#ecf4ee",
    components: [
      { name: "submariner-addon", konflux: "submariner-addon-acm", bundle: "acm-operator-bundle", repo: "https://github.com/stolostron/submariner-addon" },
      { name: "submariner-route-agent", konflux: "submariner-route-agent", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner" },
      { name: "lighthouse-agent", konflux: "lighthouse-agent", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/lighthouse" },
      { name: "lighthouse-coredns", konflux: "lighthouse-coredns", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/lighthouse" },
      { name: "nettest", konflux: "nettest", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner" },
      { name: "submariner-globalnet", konflux: "submariner-globalnet", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner" },
      { name: "submariner-operator", konflux: "submariner-operator", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner-operator" },
      { name: "submariner-gateway", konflux: "submariner-gateway", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner" },
      { name: "subctl", konflux: "subctl", bundle: "submariner-operator-bundle", repo: "https://github.com/submariner-io/submariner" },
    ]
  },
  {
    squad: "Edge Manager",
    jira: "Edge Manager",
    color: "#89888d",
    colorLight: "#f4f5f7",
    components: [
      { name: "flightctl-api", konflux: "flightctl-api", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl" },
      { name: "flightctl-ocp-ui", konflux: "flightctl-ocp-ui", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl-ui" },
      { name: "flightctl-periodic", konflux: "flightctl-periodic", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl" },
      { name: "flightctl-ui", konflux: "flightctl-ui", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl-ui" },
      { name: "flightctl-worker", konflux: "flightctl-worker", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl" },
      { name: "flightctl-cli-artifacts", konflux: "flightctl-cli-artifacts", bundle: null, repo: null },
      { name: "flightctl-alert-exporter", konflux: "flightctl-alert-exporter", bundle: null, repo: null },
      { name: "flightctl-alertmanager-proxy", konflux: "flightctl-alertmanager-proxy", bundle: null, repo: null },
      { name: "flightctl-db-setup", konflux: "flightctl-db-setup", bundle: null, repo: null },
      { name: "flightctl-db-userinfo-proxy", konflux: "flightctl-db-userinfo-proxy", bundle: null, repo: null },
      { name: "origin-cli", konflux: "origin-cli", bundle: null, repo: null },
      { name: "redis-7-c9s", konflux: "redis-7-c9s", bundle: null, repo: null },
    ]
  },
  {
    squad: "Global Hub",
    jira: "Global Hub",
    color: "#1f75cb",
    colorLight: "#e9f0fb",
    components: [
      { name: "globalhub-operator", konflux: "globalhub-operator", bundle: "globalhub-operator-bundle", repo: "https://github.com/stolostron/multicluster-global-hub" },
      { name: "globalhub-manager", konflux: "globalhub-manager", bundle: "globalhub-operator-bundle", repo: "https://github.com/stolostron/multicluster-global-hub" },
      { name: "globalhub-agent", konflux: "globalhub-agent", bundle: "globalhub-operator-bundle", repo: "https://github.com/stolostron/multicluster-global-hub" },
      { name: "globalhub-postgres-exporter", konflux: "globalhub-postgres-exporter", bundle: "globalhub-operator-bundle", repo: null },
      { name: "globalhub-grafana", konflux: "globalhub-grafana", bundle: "globalhub-operator-bundle", repo: null },
      { name: "globalhub-kessel-inventory-api", konflux: "globalhub-kessel-inventory-api", bundle: "globalhub-operator-bundle", repo: null },
      { name: "postgresql-13", konflux: "postgresql-13", bundle: "acm-operator-bundle", repo: null },
    ]
  },
  {
    squad: "Infrastructure Operator",
    jira: "Infrastructure Operator",
    color: "#c17d10",
    colorLight: "#fdf1dd",
    components: [
      { name: "agent-service", konflux: "agent-service", bundle: "mce-operator-bundle", repo: null },
    ]
  },
  {
    squad: "Flight Control",
    jira: "Flight Control",
    color: "#6b4fbb",
    colorLight: "#f4f0ff",
    components: [
      { name: "flightctl", konflux: "flightctl", bundle: "acm-operator-bundle", repo: "https://github.com/flightctl/flightctl" },
    ]
  },
];

export const allBundles = [...new Set(
  squads.flatMap(s => s.components.map(c => c.bundle).filter(Boolean))
)].sort((a, b) => {
  // Prioritize MCE and ACM at the top
  const priority = { 'mce-operator-bundle': 0, 'acm-operator-bundle': 1 }
  const aPriority = priority[a] ?? 2
  const bPriority = priority[b] ?? 2
  
  if (aPriority !== bPriority) {
    return aPriority - bPriority
  }
  // For the rest, sort alphabetically
  return a.localeCompare(b)
});
