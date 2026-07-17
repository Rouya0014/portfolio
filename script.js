/* === DATA === */
var PROJ = {
  "infra-ad":{title:"Infrastructure Active Directory",file:"infra-ad.sh",techs:["Windows Server 2016-2025","AD DS","DNS","DHCP","GPO"],status:"online",
    img:"images/infra-ad.jpg",
    steps:[
    {n:1,title:"Installation & Réseau",items:["Configuration IP statique et DNS Loopback","Installation du rôle AD DS via Server Manager"]},
    {n:2,title:"Promotion du contrôleur (Dcpromo)",items:["Création d'une nouvelle forêt et d'un domaine racine","Configuration du niveau fonctionnel du domaine","Intégration DNS intégré à l'AD"]},
    {n:3,title:"Organisation & GPO",items:["Structuration des OUs (Direction, Services, Users, Computers)","Application de GPO de sécurité (lockscreen, restriction USB, audit)","Stratégie de mot de passe complexe et délégation de droits"]}
  ]},
  "network-sec":{title:"Sécurité Réseau & Firewall",file:"network-sec.sh",techs:["Pfsense","OPNsense","Stormshield","VLANs","Wireshark"],status:"online",
    img:"images/network-sec.jpg",
    steps:[
    {n:1,title:"Déploiement et configuration",items:["Installation Pfsense/OPNsense sur VM dédiée","Configuration interfaces WAN/LAN/DMZ","Interface d'administration HTTPS avec certificat auto-signé"]},
    {n:2,title:"Segmentation VLAN",items:["Création des VLANs par zone (Users / Serveurs / DMZ / Admin)","Règles inter-VLAN et politique de moindre privilège","DHCP par VLAN avec scopes dédiés"]},
    {n:3,title:"Analyse & Durcissement",items:["Capture et analyse de trafic avec Wireshark","Règles de filtrage par service et port","Exploration des fonctionnalités Stormshield (CSNA)"]}
  ]},
  "supervision":{title:"Stack de Supervision",file:"supervision.sh",techs:["Centreon","Checkmk","Zabbix","SNMP","Alerting"],status:"online",
    img:"images/supervision.jpg",
    steps:[
    {n:1,title:"Déploiement des outils",items:["Installation Centreon sur VM Debian","Installation Checkmk et Zabbix en parallèle pour comparaison","Configuration des agents SNMP sur les hôtes cibles"]},
    {n:2,title:"Surveillance des hôtes",items:["Ajout des hôtes Windows Server et Linux","Création des services : CPU, RAM, disques, interfaces réseau","Groupes d'hôtes et vues personnalisées"]},
    {n:3,title:"Alertes & Notifications",items:["Définition des seuils critiques par service","Configuration des notifications (mail)","Comparatif des interfaces Centreon / Checkmk / Zabbix"]}
  ]},
  "homelab-docker":{title:"Homelab Docker",file:"homelab-docker.sh",techs:["Docker","Docker Compose","Portainer","Dockhand","Beszel","Debian"],status:"online",
    img:"images/homelab-docker.jpg",
    steps:[
    {n:1,title:"Installation & Gestion",items:["Docker Engine sur Debian, conteneurs définis en Docker Compose (YAML)","Portainer comme interface graphique de gestion","Dockhand pour la gestion globale du parc de conteneurs"]},
    {n:2,title:"Déploiement de services",items:["Stack multimédia self-hosted en conteneurs","Monitoring léger des ressources avec Beszel","Veille techno continue sur les nouveaux outils self-hosted"]},
    {n:3,title:"Maintenance",items:["Mises à jour des images automatisées via Dockhand","Nettoyage des images et volumes inutilisés via Dockhand","État du parc directement visible dans Dockhand, sans script de supervision dédié"]}
  ]},
  "automatisation":{title:"Scripts d'Automatisation",file:"automatisation.sh",techs:["PowerShell","Bash","AD Module","Exchange","Cron","SSH"],status:"online",
    img:"images/automatisation.jpg",
    steps:[
    {n:1,title:"PowerShell — Exchange & Provisioning AD",items:["Création et configuration de boîtes aux lettres Exchange","Création d'utilisateurs en masse depuis un CSV, attribution des groupes par département","Génération de mots de passe sécurisés et notification par mail"]},
    {n:2,title:"PowerShell — GPO & Rapports",items:["Création et liaison de GPO via PowerShell (New-GPO / Set-GPLink)","Gestion des groupes AD (membres, périmètre, nettoyage inactifs)","Rapport hebdomadaire des comptes inactifs (+90 jours)"]},
    {n:3,title:"Bash — Collecte d'informations VM",items:["Récupération CPU, RAM, disques, réseau via commandes système","Parsing avec grep, awk, sed pour structurer les données","Export au format texte/CSV lisible"]},
    {n:4,title:"Bash — Automatisation & contexte DGFiP",items:["Exécution automatique via cron job, connexion SSH sur les VMs distantes","Script de collecte pré-intervention (état des VMs avant arrêt)","Vérification de l'état des services critiques post-redémarrage"]}
  ]}
};

var CARDS = [
  {id:"infra-ad",      name:"Infrastructure Active Directory",desc:"Déploiement complet d'un domaine AD avec DNS, DHCP, GPO et structuration des OUs.",techs:["Windows Server","AD DS","GPO"],        status:"online"},
  {id:"network-sec",   name:"Sécurité Réseau & Firewall",     desc:"Pfsense, OPNsense, Stormshield : segmentation VLAN, filtrage et analyse de trafic.",  techs:["Pfsense","OPNsense","Stormshield"],status:"online"},
  {id:"supervision",   name:"Stack de Supervision",           desc:"Centreon, Checkmk, Zabbix : surveillance hôtes, services, seuils et alertes mail.",    techs:["Centreon","Checkmk","Zabbix"],     status:"online"},
  {id:"homelab-docker",name:"Homelab Docker",                 desc:"Portainer et Dockhand pour la gestion, stack multimédia et monitoring léger avec Beszel.", techs:["Portainer","Dockhand","Beszel"],    status:"online"},
  {id:"automatisation",name:"Scripts d'Automatisation",       desc:"PowerShell pour Exchange, AD et GPO ; Bash pour la collecte d'infos VM et les tâches planifiées.", techs:["PowerShell","Bash","Cron"], status:"online"}
];

var SKILLS = [
  {t:"Windows Server",c:"i"},{t:"Debian Linux",c:"i"},{t:"Oracle Linux",c:"i"},{t:"Red Hat",c:"i"},
  {t:"Proxmox",c:"i"},{t:"VMware ESXi",c:"i"},{t:"Virt Manager",c:"i"},{t:"Docker",c:"i"},{t:"Docker Compose",c:"i"},
  {t:"Portainer",c:"i"},{t:"Dockhand",c:"i"},{t:"Exchange",c:"i"},{t:"Microsoft 365",c:"i"},{t:"AD / DNS",c:"i"},
  {t:"TCP/IP",c:"r"},{t:"Pfsense",c:"r"},{t:"OPNsense",c:"r"},{t:"Stormshield",c:"r"},
  {t:"Wireshark",c:"r"},{t:"Câblage / Brassage",c:"r"},{t:"POS",c:"r"},{t:"Hardening",c:"r"},{t:"VoIP",c:"r"},
  {t:"Centreon",c:"c"},{t:"Checkmk",c:"c"},{t:"Zabbix",c:"c"},{t:"Eyes of Networks",c:"c"},{t:"Beszel",c:"c"},{t:"GLPI",c:"c"},{t:"Conception d'infra",c:"c"},
  {t:"PowerShell",c:"s"},{t:"Bash",c:"s"},{t:"Git",c:"s"},{t:"SQL",c:"s"},{t:"Gestion de projet",c:"s"},{t:"Helpdesk N1/N2",c:"s"}
];

/* Monochrome icons (currentColor, inherit each bubble's accent) */
var ICONS={
  "Windows Server":'<svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6.6" height="6.6"/><rect x="8.4" y="1" width="6.6" height="6.6"/><rect x="1" y="8.4" width="6.6" height="6.6"/><rect x="8.4" y="8.4" width="6.6" height="6.6"/></svg>',
  "Debian Linux":'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1c-1.5 0-2.3 1.3-2.3 2.8 0 .9.3 1.5.3 1.5-1.8.6-2.7 2.4-2.7 4.5 0 2.6 1.7 4.2 1.2 5.2-.2.4.2.7.6.5.8-.4 1.4-1.1 1.4-1.1s.4.5 1.5.5 1.5-.5 1.5-.5.6.7 1.4 1.1c.4.2.8-.1.6-.5-.5-1-1.2-2.6 1.2-5.2 0-2.1-.9-3.9-2.7-4.5 0 0 .3-.6.3-1.5C10.3 2.3 9.5 1 8 1Z"/></svg>',
  "Oracle Linux":'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1c-1.5 0-2.3 1.3-2.3 2.8 0 .9.3 1.5.3 1.5-1.8.6-2.7 2.4-2.7 4.5 0 2.6 1.7 4.2 1.2 5.2-.2.4.2.7.6.5.8-.4 1.4-1.1 1.4-1.1s.4.5 1.5.5 1.5-.5 1.5-.5.6.7 1.4 1.1c.4.2.8-.1.6-.5-.5-1-1.2-2.6 1.2-5.2 0-2.1-.9-3.9-2.7-4.5 0 0 .3-.6.3-1.5C10.3 2.3 9.5 1 8 1Z"/></svg>',
  "Red Hat":'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1c-1.5 0-2.3 1.3-2.3 2.8 0 .9.3 1.5.3 1.5-1.8.6-2.7 2.4-2.7 4.5 0 2.6 1.7 4.2 1.2 5.2-.2.4.2.7.6.5.8-.4 1.4-1.1 1.4-1.1s.4.5 1.5.5 1.5-.5 1.5-.5.6.7 1.4 1.1c.4.2.8-.1.6-.5-.5-1-1.2-2.6 1.2-5.2 0-2.1-.9-3.9-2.7-4.5 0 0 .3-.6.3-1.5C10.3 2.3 9.5 1 8 1Z"/></svg>',
  "Proxmox":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M8 1.2L14 4.6V11.4L8 14.8L2 11.4V4.6Z"/></svg>',
  "VMware ESXi":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><rect x="2" y="1.5" width="12" height="13" rx="1.2"/><line x1="2" y1="6" x2="14" y2="6"/><line x1="2" y1="10" x2="14" y2="10"/><circle cx="4" cy="3.7" r=".6" fill="currentColor" stroke="none"/><circle cx="4" cy="8" r=".6" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r=".6" fill="currentColor" stroke="none"/></svg>',
  "Virt Manager":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><rect x="1" y="2" width="14" height="9" rx="1"/><line x1="5.5" y1="14" x2="10.5" y2="14"/><line x1="8" y1="11" x2="8" y2="14"/><rect x="4.5" y="4.3" width="7" height="4.4" rx=".5" fill="currentColor" stroke="none" opacity=".4"/></svg>',
  "Docker":'<svg viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="6" width="2.3" height="2.3"/><rect x="4.7" y="6" width="2.3" height="2.3"/><rect x="7.4" y="6" width="2.3" height="2.3"/><rect x="4.7" y="3.2" width="2.3" height="2.3"/><path d="M.5 8.7s1 4.6 6.6 4.6c4.5 0 6.5-2.2 7-4.5-1 .3-2 .1-2 .1s-.3-1-1.2-1.5c-.4.6-.5 1.4-.5 1.4H1.2c-.2-.1-.5-.2-.7-.1Z"/></svg>',
  "Docker Compose":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><rect x="2" y="1.5" width="12" height="13" rx="1"/><line x1="4.5" y1="5" x2="11.5" y2="5"/><line x1="4.5" y1="7.6" x2="9.5" y2="7.6"/><line x1="4.5" y1="10.2" x2="11.5" y2="10.2"/><line x1="4.5" y1="12.4" x2="8" y2="12.4"/></svg>',
  "Portainer":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><circle cx="8" cy="8" r="2"/><circle cx="8" cy="8" r="6"/><line x1="8" y1="2" x2="8" y2="5"/><line x1="8" y1="11" x2="8" y2="14"/><line x1="2" y1="8" x2="5" y2="8"/><line x1="11" y1="8" x2="14" y2="8"/><line x1="3.8" y1="3.8" x2="5.8" y2="5.8"/><line x1="10.2" y1="10.2" x2="12.2" y2="12.2"/><line x1="12.2" y1="3.8" x2="10.2" y2="5.8"/><line x1="5.8" y1="10.2" x2="3.8" y2="12.2"/></svg>',
  "Dockhand":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2a3 3 0 0 0-3.9 3.9L2 11l2 2 5.1-5.1A3 3 0 0 0 13 5l-2.2 2.2-1.5-.5-.5-1.5L11 2Z"/></svg>',
  "Exchange":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="14" height="10" rx="1.2"/><path d="M1.5 4l6.5 5 6.5-5"/></svg>',
  "Microsoft 365":'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4.7 11.8a3 3 0 0 1 .3-6 4 4 0 0 1 7.6 1.3A2.5 2.5 0 0 1 12.2 11.8H4.7Z"/></svg>',
  "AD / DNS":'<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="2.5" r="1.7"/><circle cx="2.5" cy="13" r="1.7"/><circle cx="13.5" cy="13" r="1.7"/><path d="M8 4.2v3L2.5 11.2M8 7.2l5.5 4" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
  "TCP/IP":'<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="3" r="1.6"/><circle cx="13" cy="3" r="1.6"/><circle cx="3" cy="13" r="1.6"/><circle cx="13" cy="13" r="1.6"/><path d="M4.4 3h7.2M3 4.4v7.2M13 4.4v7.2M4.4 13h7.2" stroke="currentColor" stroke-width="1" fill="none"/></svg>',
  "Pfsense":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M8 1.3 14 3.4V8c0 4-2.6 6.3-6 7.3C4.6 14.3 2 12 2 8V3.4L8 1.3Z"/></svg>',
  "OPNsense":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 1.3 14 3.4V8c0 4-2.6 6.3-6 7.3C4.6 14.3 2 12 2 8V3.4L8 1.3Z"/><path d="M5.5 8.2l1.8 1.8 3.2-3.6"/></svg>',
  "Stormshield":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"><path d="M8 1.3 14 3.4V8c0 4-2.6 6.3-6 7.3C4.6 14.3 2 12 2 8V3.4L8 1.3Z"/><rect x="6" y="7.3" width="4" height="3.2" rx=".5"/><path d="M6.7 7.3V6a1.3 1.3 0 0 1 2.6 0v1.3"/></svg>',
  "Wireshark":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="6.5" r="4.5"/><line x1="9.7" y1="9.7" x2="14" y2="14"/><path d="M3.5 6.5h1l.8-2 1 4 .8-2h1.4" stroke-width="1"/></svg>',
  "Câblage / Brassage":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 1.5v4M7 1.5v4M9 1.5v4M11 1.5v4"/><path d="M4 5.5h8v3.5a2 2 0 0 1-1 1.7v2.3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-2.3a2 2 0 0 1-1-1.7V5.5Z"/></svg>',
  "POS":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="1.5" y="1.5" width="13" height="13" rx=".5"/><line x1="1.5" y1="6.3" x2="14.5" y2="6.3"/><line x1="1.5" y1="10.6" x2="14.5" y2="10.6"/><line x1="6.3" y1="1.5" x2="6.3" y2="6.3"/><line x1="10" y1="6.3" x2="10" y2="14.5"/></svg>',
  "Hardening":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.3" width="10" height="7" rx="1"/><path d="M5 7.3V5a3 3 0 0 1 6 0v2.3"/></svg>',
  "VoIP":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9V7.5a5.5 5.5 0 0 1 11 0V9"/><rect x="1.5" y="9" width="3" height="4" rx="1"/><rect x="11.5" y="9" width="3" height="4" rx="1"/><path d="M14.5 13v.5a2 2 0 0 1-2 2h-2.3"/></svg>',
  "Centreon":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M2 12.5a6 6 0 0 1 12 0"/><line x1="8" y1="12.5" x2="10.6" y2="8.2"/><circle cx="8" cy="12.5" r=".9" fill="currentColor" stroke="none"/></svg>',
  "Checkmk":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.3"/><path d="M5.2 8.3l1.9 1.9 3.7-4.1"/></svg>',
  "Zabbix":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.3a4 4 0 0 1 8 0v2.5l1.2 2H2.8l1.2-2V7.3Z"/><path d="M6.5 12.8a1.6 1.6 0 0 0 3 0"/></svg>',
  "Eyes of Networks":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8s2.7-4.5 7-4.5S15 8 15 8s-2.7 4.5-7 4.5S1 8 1 8Z"/><circle cx="8" cy="8" r="2"/></svg>',
  "Beszel":'<svg viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="9" width="2.6" height="5"/><rect x="6.7" y="5.5" width="2.6" height="8.5"/><rect x="11.4" y="2" width="2.6" height="12"/></svg>',
  "GLPI":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2.5" width="10" height="12" rx="1"/><rect x="5.5" y="1" width="5" height="2.4" rx=".6" fill="currentColor" stroke="none"/><line x1="5.3" y1="7" x2="10.7" y2="7"/><line x1="5.3" y1="9.3" x2="10.7" y2="9.3"/><line x1="5.3" y1="11.6" x2="8.5" y2="11.6"/></svg>',
  "Conception d'infra":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"><rect x="1.5" y="1.5" width="4" height="4" rx=".5"/><rect x="10.5" y="1.5" width="4" height="4" rx=".5"/><rect x="6" y="10.5" width="4" height="4" rx=".5"/><path d="M3.5 5.5v3a2 2 0 0 0 2 2h.5M12.5 5.5v3a2 2 0 0 1-2 2h-.5"/></svg>',
  "PowerShell":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3l4.5 5L2 13"/><line x1="8" y1="13" x2="14" y2="13"/></svg>',
  "Bash":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="1" y="2" width="14" height="12" rx="1.4"/><path d="M3.3 6l2.4 2.5-2.4 2.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="7.3" y1="11" x2="11.3" y2="11" stroke-linecap="round"/></svg>',
  "SQL":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><ellipse cx="8" cy="3.3" rx="6" ry="2"/><path d="M2 3.3v9.4c0 1.1 2.7 2 6 2s6-.9 6-2V3.3"/><path d="M2 8c0 1.1 2.7 2 6 2s6-.9 6-2"/></svg>',
  "Gestion de projet":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="2" width="13" height="12" rx="1"/><line x1="6" y1="2" x2="6" y2="14"/><line x1="10.5" y1="2" x2="10.5" y2="14"/><rect x="2.6" y="3.6" width="2.2" height="2.2" rx=".3" fill="currentColor" stroke="none"/><rect x="7.1" y="3.6" width="2.2" height="2.2" rx=".3" fill="currentColor" stroke="none"/><rect x="2.6" y="7" width="2.2" height="2.2" rx=".3" fill="currentColor" stroke="none"/></svg>',
  "Git":'<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="4" cy="3.5" r="1.6"/><circle cx="4" cy="12.5" r="1.6"/><circle cx="11.5" cy="7.5" r="1.6"/><path d="M4 5.1v5.8" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M4 6.5a5 5 0 0 0 5 5h1.1" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
  "Helpdesk N1/N2":'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="8" cy="8" r="6.3"/><circle cx="8" cy="8" r="2.6"/><line x1="3.5" y1="3.5" x2="6" y2="6"/><line x1="12.5" y1="3.5" x2="10" y2="6"/><line x1="3.5" y1="12.5" x2="6" y2="10"/><line x1="12.5" y1="12.5" x2="10" y2="10"/></svg>'
};

/* === CLOCK === */
function tick(){document.getElementById("clk").textContent=new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}
setInterval(tick,1000);tick();

/* === FONT TITLE === */
var FONTS=["JetBrains Mono,monospace","Bebas Neue,sans-serif","Playfair Display,serif","Caveat,cursive","VT323,monospace","Abril Fatface,serif","Press Start 2P,cursive","Dancing Script,cursive","Oswald,sans-serif","Courier New,monospace"];
var nameEl=document.getElementById("hn");
"THÉO T.".split("").forEach(function(c){
  if(c===" "){var sp=document.createElement("span");sp.style.cssText="display:inline-block;width:.3em";nameEl.appendChild(sp);return}
  var s=document.createElement("span");s.className="hl2";s.textContent=c;s.dataset.fi="0";
  s.addEventListener("mouseenter",function(){
    var cur=+s.dataset.fi,next;
    do{next=Math.floor(Math.random()*FONTS.length)}while(next===cur);
    s.style.fontFamily=FONTS[next];s.dataset.fi=String(next);
    s.style.transition="none";s.style.color="#3B6CF4";
    requestAnimationFrame(function(){requestAnimationFrame(function(){s.style.transition="color .5s ease";s.style.color=""})});
  });
  nameEl.appendChild(s);
});
var nc=document.createElement("span");nc.className="hnc";nameEl.appendChild(nc);

/* === TERMINAL === */
var to=document.getElementById("to"),tin=document.getElementById("tin");
var hist=[],hix=-1;
var PR='<span class="tu">root</span><span class="tat">@</span><span class="tho">portfolio</span><span class="tcp">:</span><span class="tpa">~</span><span class="tdo"> % </span>';
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function row(h,c){var d=document.createElement("div");d.className="tr "+(c||"");d.innerHTML=h;to.appendChild(d);to.scrollTop=to.scrollHeight}
function cmd(t){row(PR+"<span class='tr-cmd'>"+esc(t)+"</span>")}
function blank(){var d=document.createElement("div");d.style.height="5px";to.appendChild(d)}

function bootTerm(){
  tin.disabled=true;
  var seq=[
    {t:"cmd",v:"./portfolio --launch"},
    {t:"ok", v:"[OK] Portfolio de Théo T. chargé."},
    {t:"ok", v:"[OK] Modules : profil, stack, labo, xp, cursus"},
    {t:"info",v:"[INFO] Tapez 'help' pour voir les commandes."}
  ];
  var i=0,ci=0,el=null;
  function tp(){
    if(i>=seq.length){blank();tin.disabled=false;tin.focus();return}
    var ln=seq[i];
    if(ln.t!=="cmd"){row(esc(ln.v),"tr-"+ln.t);i++;setTimeout(tp,200);return}
    if(ci===0){var d=document.createElement("div");d.className="tr";d.innerHTML=PR+"<span class='tr-cmd' id='bc'></span>";to.appendChild(d);el=d.querySelector("#bc")}
    if(ci<ln.v.length){el.textContent+=ln.v[ci++];to.scrollTop=to.scrollHeight;setTimeout(tp,42+Math.random()*22)}
    else{ci=0;i++;setTimeout(tp,230)}
  }
  setTimeout(tp,300);
}

var SL_ART=[
"           (@)",
"        (@@)",
"     (@@@)",
"      ====        ________                ___________ ",
"  _D _|  |_______/        \\__I_I_____===__|_________| ",
"   |(_)---  |   H\\________/ |   |        =|___ ___|   _________________ ",
"   /     |  |   H  |  |     |   |         ||_| |_||   _| \\_____A ",
"  |      |  |   H  |__--------------------| [___] |   =| | ",
"  | ________|___H__/__|_____/[][]~\\_______|       |   -| | ",
"  |/ |   |-----------I_____I [][] []  D   |=======|____|________________________|_ ",
"__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__|__________________________|_ ",
" |/-=|___|=    ||    ||    ||    |_____/~\\___/          |_D__D__D_|  |_D__D__D_|   "
].join("\n");

var CMDS={
  sl:function(){
    var wrap=document.createElement("div");wrap.className="sl-wrap";
    var pre=document.createElement("pre");pre.className="sl-train";pre.textContent=SL_ART;
    wrap.appendChild(pre);
    to.appendChild(wrap);
    to.scrollTop=to.scrollHeight;
    setTimeout(function(){wrap.remove()},5100);
    return[];
  },
  help:function(){return[
    {c:"tr-info",t:"Commandes disponibles :"},
    {c:"tr-out",t:"  whoami        — Infos sur l'admin"},
    {c:"tr-out",t:"  ls            — Lister les répertoires"},
    {c:"tr-out",t:"  ls labo       — Lister les projets du labo"},
    {c:"tr-out",t:"  projects      — Projets avec identifiant"},
    {c:"tr-out",t:"  openproject   — ex: openproject infra-ad"},
    {c:"tr-out",t:"  cd <section>  — ex: cd labo"},
    {c:"tr-out",t:"  clear         — Effacer le terminal"}
  ]},
  whoami:function(){return[
    {c:"tr-ok",t:"Théo T. — Administrateur Système & Réseau"},
    {c:"tr-out",t:"DGFiP / ESI 35  ·  Alternance 2024→2026"},
    {c:"tr-out",t:"CSNA · CCNA 1&3 · RNCP N6 ASR (ENI)"},
    {c:"tr-out",t:"Statut : Ouvert aux opportunités (sept. 2026)"}
  ]},
  ls:function(a){
    if(a[0]==="labo"||a[0]==="./labo"){
      var r=[{c:"tr-info",t:"~/labo $"}];
      Object.keys(PROJ).forEach(function(k){r.push({c:"tr-out",t:"  -rw-r--r--  "+PROJ[k].file})});
      return r;
    }
    return[{c:"tr-out",t:"drwxr-xr-x  profil/"},{c:"tr-out",t:"drwxr-xr-x  stack/"},{c:"tr-out",t:"drwxr-xr-x  labo/"},{c:"tr-out",t:"drwxr-xr-x  xp/"},{c:"tr-out",t:"drwxr-xr-x  cursus/"},{c:"tr-out",t:"drwxr-xr-x  contact/"}];
  },
  projects:function(){
    var r=[{c:"tr-info",t:"Projets disponibles :"}];
    Object.keys(PROJ).forEach(function(k){r.push({c:"tr-out",t:"  "+k.padEnd(18)+" — "+PROJ[k].title})});
    return r;
  },
  openproject:function(a){
    var id=a[0];
    if(!id)return[{c:"tr-err",t:"Usage : openproject <id>  (ex: openproject infra-ad)"}];
    if(!PROJ[id])return[{c:"tr-err",t:"Projet introuvable : "+id+" — tapez 'projects' pour la liste"}];
    setTimeout(function(){om(id)},200);
    return[{c:"tr-ok",t:"→ Ouverture de "+PROJ[id].title+"..."}];
  },
  cd:function(a){
    var t=(a[0]||"").replace("./","").replace("/","");
    var v=["profil","stack","labo","xp","cursus","contact"];
    if(!t)return[{c:"tr-err",t:"cd: argument manquant"}];
    if(v.indexOf(t)<0)return[{c:"tr-err",t:"cd: "+t+": répertoire introuvable"}];
    setTimeout(function(){var el=document.getElementById(t);if(el)el.scrollIntoView({behavior:"smooth"})},300);
    return[{c:"tr-ok",t:"→ /"+t}];
  },
  clear:function(){to.innerHTML="";return[]}
};

tin.addEventListener("keydown",function(e){
  if(e.key==="Enter"){
    var raw=tin.value.trim();if(!raw){blank();return}
    var parts=raw.split(/\s+/),c=parts[0].toLowerCase(),args=parts.slice(1);
    cmd(raw);hist.unshift(raw);hix=-1;tin.value="";
    var fn=CMDS[c];
    if(fn){var res=fn(args);if(res){res.forEach(function(r){row(esc(r.t),r.c)});blank()}}
    else{row(esc(c+": commande introuvable — tapez 'help'"),"tr-err");blank()}
  }
  if(e.key==="ArrowUp"){e.preventDefault();if(hix<hist.length-1){hix++;tin.value=hist[hix]}}
  if(e.key==="ArrowDown"){e.preventDefault();if(hix>0){hix--;tin.value=hist[hix]}else{hix=-1;tin.value=""}}
});

/* === LABO CARDS === */
CARDS.forEach(function(card){
  var div=document.createElement("div");div.className="lcard";
  var fname=PROJ[card.id].file;
  var techs=card.techs.map(function(t){return"<span class='ltc'>"+t+"</span>"}).join("");
  var son=card.status==="online";
  div.innerHTML="<div class='lwc'><div class='ltls'><div class='ltl ltlr'></div><div class='ltl ltly'></div><div class='ltl ltlg'></div></div><span class='lfn'>"+fname+"</span></div><div class='lbd'><div class='ltcs'>"+techs+"</div><div class='lnm'>"+card.name+"</div><p class='ldc'>"+card.desc+"</p><div class='lft'><span class='s2 "+(son?"on":"wp")+"'><span class='s2d'></span>"+(son?"ONLINE":"WIP")+"</span><span class='oh'>→ cliquer pour détails</span></div></div>";
  div.addEventListener("click",function(){om(card.id)});
  document.getElementById("lg").appendChild(div);
});

/* === MODAL === */
function om(id){
  var p=PROJ[id];if(!p)return;
  document.getElementById("pfn").innerHTML="<span class='wtp'>~/labo/</span>&thinsp;<span class='wtf'>"+p.file+"</span>";
  var techs=p.techs.map(function(t){return"<span class='ptc'>"+t+"</span>"}).join("");
  var steps=p.steps.map(function(s){
    var items=s.items.map(function(i){return"<li>"+esc(i)+"</li>"}).join("");
    return"<div class='pstep'><div class='psth'><div class='pstn'>"+s.n+"</div><div class='psttt'>"+s.title+"</div></div><ul class='psli'>"+items+"</ul></div>";
  }).join("");
  var imgBlock=p.img?"<div class='proj-img'><img src='"+p.img+"' alt='"+p.title+"'><div class='proj-img-ph'><span class='phi'>+</span><span class='pht'>Capture d'écran à ajouter</span><span class='phf'>"+p.img+"</span></div></div>":"";
  document.getElementById("pbd").innerHTML="<div class='ptl'>"+p.title+"</div><div class='ptcs'>"+techs+"</div>"+imgBlock+"<div class='psteps'>"+steps+"</div>";
  if(p.img){
    var imgEl=document.querySelector("#pbd .proj-img img");
    if(imgEl){
      imgEl.addEventListener("error",function(){
        this.style.display="none";
        this.nextElementSibling.style.display="flex";
      });
    }
  }
  document.getElementById("pm").classList.add("open");
}
function cm(){document.getElementById("pm").classList.remove("open")}
document.addEventListener("keydown",function(e){if(e.key==="Escape")cm()});
document.getElementById("pm").addEventListener("click",function(e){if(e.target===this)cm()});
document.getElementById("pcx").addEventListener("click",cm);
document.getElementById("hwrap").addEventListener("click",function(){document.getElementById("tin").focus()});

/* === BUBBLES === */
var arena=document.getElementById("arena");
var bubs=[],rafId=null,aVis=false,aReady=false;

function setupBubbles(){
  if(aReady)return;
  var W=arena.offsetWidth,H=arena.offsetHeight;
  if(W<10||H<10)return;
  aReady=true;
  SKILLS.forEach(function(s){
    var el=document.createElement("div");
    el.className="bub b-"+s.c;
    var ic=ICONS[s.t]?"<span class='bub-ic'>"+ICONS[s.t]+"</span>":"";
    el.innerHTML=ic+"<span>"+esc(s.t)+"</span>";
    el.style.visibility="hidden";el.style.position="absolute";
    arena.appendChild(el);
    var hw=Math.max(el.offsetWidth/2,30),hh=Math.max(el.offsetHeight/2,12);
    el.style.visibility="";
    var x=hw+6+Math.random()*(W-hw*2-12);
    var y=hh+6+Math.random()*(H-hh*2-12);
    for(var a=0;a<300;a++){
      var cx=hw+6+Math.random()*(W-hw*2-12);
      var cy=hh+6+Math.random()*(H-hh*2-12);
      var ok=true;
      for(var j=0;j<bubs.length;j++){
        if(Math.abs(cx-bubs[j].x)<hw+bubs[j].hw+8&&Math.abs(cy-bubs[j].y)<hh+bubs[j].hh+6){ok=false;break}
      }
      if(ok){x=cx;y=cy;break}
    }
    var ang=Math.random()*Math.PI*2,spd=.25+Math.random()*.4;
    bubs.push({el:el,x:x,y:y,hw:hw,hh:hh,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd});
    el.style.left=(x-hw)+"px";el.style.top=(y-hh)+"px";
  });
  loopBubbles();
}

function loopBubbles(){
  var W=arena.offsetWidth,H=arena.offsetHeight;
  function loop(){
    if(!aVis){rafId=null;return}
    bubs.forEach(function(b){
      b.vx+=(Math.random()-.5)*.018;b.vy+=(Math.random()-.5)*.018;
      var sp=Math.sqrt(b.vx*b.vx+b.vy*b.vy),mx=1.4;
      if(sp>mx){b.vx*=mx/sp;b.vy*=mx/sp}
      b.x+=b.vx;b.y+=b.vy;
      if(b.x-b.hw<4){b.x=b.hw+4;b.vx=Math.abs(b.vx)}
      if(b.x+b.hw>W-4){b.x=W-b.hw-4;b.vx=-Math.abs(b.vx)}
      if(b.y-b.hh<4){b.y=b.hh+4;b.vy=Math.abs(b.vy)}
      if(b.y+b.hh>H-4){b.y=H-b.hh-4;b.vy=-Math.abs(b.vy)}
    });
    for(var i=0;i<bubs.length;i++){
      for(var j=i+1;j<bubs.length;j++){
        var a=bubs[i],b=bubs[j];
        var dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y);
        var mx2=a.hw+b.hw+8,my2=a.hh+b.hh+6;
        if(dx<mx2&&dy<my2){
          var sx=a.x>=b.x?1:-1,sy=a.y>=b.y?1:-1;
          if(mx2-dx<my2-dy){a.vx+=sx*.11;b.vx-=sx*.11;a.x+=sx*(mx2-dx)*.18;b.x-=sx*(mx2-dx)*.18}
          else{a.vy+=sy*.11;b.vy-=sy*.11;a.y+=sy*(my2-dy)*.18;b.y-=sy*(my2-dy)*.18}
        }
      }
    }
    bubs.forEach(function(b){b.el.style.left=(b.x-b.hw)+"px";b.el.style.top=(b.y-b.hh)+"px"});
    rafId=requestAnimationFrame(loop);
  }
  rafId=requestAnimationFrame(loop);
}

new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    aVis=e.isIntersecting;
    if(aVis&&!aReady)setupBubbles();
    else if(aVis&&aReady&&!rafId)loopBubbles();
  });
},{threshold:.1}).observe(arena);

/* === OBSERVERS === */
var tlw=document.getElementById("tlw");
new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add("vis")})},{threshold:.15}).observe(tlw);

var navLinks=document.querySelectorAll(".nl");
var secObs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      var id=e.target.id;
      navLinks.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+id)});
    }
  });
},{threshold:.25});
document.querySelectorAll("section").forEach(function(s){secObs.observe(s)});

var fadeObs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add("vis")});
},{threshold:.08});
document.querySelectorAll(".fi").forEach(function(el){fadeObs.observe(el)});

/* === AFK: 5min → 1er popup, puis 1/min, fermer 1 = fermer tous === */
var afkT,popL,afkOn=false,pIdx=0,zTop=10001,afkSt=0;
var XPM=[
  {title:"USER.exe — Erreur d'application",ico:"&#9888;&#65039;",body:"<strong>USER.exe</strong> a cessé de fonctionner.<br><br>Processus humain : <code>IDLE — NOT RESPONDING</code>"},
  {title:"Alerte Sécurité — Poste non verrouillé",ico:"&#128737;&#65039;",body:"Votre poste est resté <strong>déverrouillé sans surveillance</strong>.<br>La DSI a été notifiée. Ticket #"+Math.floor(Math.random()*9999)+" créé."},
  {title:"Session_Humain.exe — Non-réponse",ico:"&#128187;",body:"Le programme <strong>ADMIN</strong> ne répond pas.<br><br>Voulez-vous attendre ou terminer le programme ?"},
  {title:"Windows Update — Redémarrage requis",ico:"&#8505;&#65039;",body:"Mise à jour critique installée :<br><strong>KB000001 — Admin_Awareness v2.0</strong><br>Redémarrage de l'admin requis."},
  {title:"Rapport d'erreur Windows",ico:"&#10060;",body:"<code>STOP : 0x0000007B</code>&nbsp;<strong>ADMIN_NOT_AT_KEYBOARD</strong><br>Si ça recommence : café moins long."},
  {title:"Économiseur d'écran activé",ico:"&#128164;",body:"Inactivité détectée. Theo T. est présumé :<br>&nbsp;• En pause café &#9749;<br>&nbsp;• Réinitialisé &#128260;<br>&nbsp;• En week-end &#127958;"}
];

function closeAll(){
  clearInterval(popL);afkOn=false;
  document.querySelectorAll(".xpw").forEach(function(w){
    w.style.transition="opacity .12s,transform .12s";w.style.opacity="0";w.style.transform="scale(.88)";
    setTimeout(function(){w.remove()},140);
  });
  resetAFK();
}

function spawn(){
  var m=XPM[pIdx%XPM.length];pIdx++;
  var el=Math.round((Date.now()-afkSt)/1000);
  var w=document.createElement("div");w.className="xpw";
  w.style.left=(60+Math.random()*Math.max(60,window.innerWidth-440))+"px";
  w.style.top= (60+Math.random()*Math.max(40,window.innerHeight-200))+"px";
  w.style.zIndex=++zTop;
  w.innerHTML="<div class='xpt'><div class='xptl'><span class='xpti'>"+m.ico+"</span><span class='xptt'>"+m.title+"</span></div><button class='xpx'>&#10005;</button></div><div class='xpb'><div class='xpic'>"+m.ico+"</div><div class='xpmsg'>"+m.body+"<br><br><small style='color:#666'>Inactif depuis : <strong>"+el+"s</strong></small></div></div><div class='xpf'><button class='xpbtn' data-xc>OK</button><button class='xpbtn' data-xc>Annuler</button></div>";
  document.body.appendChild(w);
  var tb=w.querySelector(".xpt"),drag=false,ox,oy;
  tb.addEventListener("mousedown",function(e){drag=true;ox=e.clientX-w.offsetLeft;oy=e.clientY-w.offsetTop;w.style.zIndex=++zTop;e.preventDefault()});
  document.addEventListener("mousemove",function(e){if(drag){w.style.left=(e.clientX-ox)+"px";w.style.top=(e.clientY-oy)+"px"}});
  document.addEventListener("mouseup",function(){drag=false});
  w.addEventListener("mousedown",function(){w.style.zIndex=++zTop});
  w.querySelector(".xpx").addEventListener("click",closeAll);
  w.querySelectorAll("[data-xc]").forEach(function(b){b.addEventListener("click",closeAll)});
}

function startAFK(){if(afkOn)return;afkOn=true;afkSt=Date.now();spawn();popL=setInterval(spawn,60000)}
function resetAFK(){if(afkOn)return;clearTimeout(afkT);afkT=setTimeout(startAFK,300000)}
["mousemove","keydown","scroll","touchstart"].forEach(function(ev){document.addEventListener(ev,resetAFK,{passive:true})});
resetAFK();

/* === EMAIL (obfuscated — reconstructed at runtime, invisible to plain-text scrapers) === */
(function(){
  var user=["j","a","n","i","t","o","r","-","m","u","m","b","o","-","d","i","a","l"];
  var domain=["d","u","c","k",".","c","o","m"];
  var addr=user.join("")+"@"+domain.join("");
  var slot=document.getElementById("email-slot");
  if(slot){
    var a=document.createElement("a");
    a.href="mailto:"+addr;
    a.textContent=addr;
    slot.innerHTML="";
    slot.appendChild(a);
  }
})();

/* === BOOT === */
bootTerm();
