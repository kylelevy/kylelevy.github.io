import sixdofThumbnail from "/public/images/6dof_thumbnail.jpg";
import neatThumbnail from "/public/images/neatThumbnail.png";
import pongDemo from "/public/images/pong_demo.gif";
import templateMakerThumbnail from "/public/images/templateMakerThumbnail.png";
import templateMaker2 from "/public/images/templateMaker2.png";
import homelabThumbnail from "/public/images/homelabThumbnail.jpg";
import CO2RobotThumbnail from "/public/images/CO2RobotThumbnail.png";
import CO2Robot2 from "/public/images/CO2Robot2.jpg";
import CO2Robot3 from "/public/images/CO2Robot3.jpg";
import SaRRobotThumbnail from "/public/images/SarRobotThumbnail.jpeg";
import SaRRobot2 from "/public/images/SaRRobot2.jpg";
import AutoGPRThumbnail from "/public/images/AutoGPRThumbnail.jpg";
import AutoGPR1 from "/public/images/AutoGPR1.jpg";
import AutoGPR2 from "/public/images/AutoGPR2.jpg";
import AutoGPR3 from "/public/images/AutoGPR3.jpg";
import AutoGPR4 from "/public/images/AutoGPR4.jpg";
import AutoGPR5 from "/public/images/AutoGPR5.jpg";
import AutoGPR6 from "/public/images/AutoGPR6.jpg";
import AutoGPR7 from "/public/images/AutoGPR7.jpg";
import AutoGPR8 from "/public/images/AutoGPR8.jpg";
import deskbuddyBuild from "/public/images/deskbuddy-build.jpg";
import deskbuddyFace from "/public/images/deskbuddy-face.jpg";
import deskbuddyClock from "/public/images/deskbuddy-clock.jpg";
import deskbuddyWeather from "/public/images/deskbuddy-weather.jpg";
import deskbuddyNotification from "/public/images/deskbuddy-notification.jpg";
import deskbuddyWebUi from "/public/images/deskbuddy-web-ui.png";
import espTrafficThumbnail from "/public/images/espTrafficThumbnail.jpg";
import espTrafficHardware from "/public/images/espTrafficHardware.jpg";
import espTrafficWebUI from "/public/images/espTrafficWebUI.png";


export const products = [
  {
    href: "",
    title: "ESP32 Traffic Display Controller",
    description:
      "An ESP32-powered two-digit seven-segment display controller featuring wireless browser-based controls, customizable animations, event countdowns, and over-the-air firmware updates.",
    thumbnail: espTrafficThumbnail,
    images: [
      espTrafficThumbnail,
      espTrafficHardware,
      espTrafficWebUI,
    ],
    stack: ["C++", "ESP32", "Arduino", "PlatformIO", "Wi-Fi", "REST API"],
    slug: "espTraffic",
    content: 
  `
  # ESP32 Network-Controlled Seven-Segment Display
  **Embedded Systems & IoT Engineering Project**
  
  ## System Architecture & Overview
  
  This project involved the development of a network-connected, two-digit seven-segment display controller built around an ESP32-WROOM-32 microcontroller. The system provides wireless control of a 14-segment GPIO interface through a browser-based dashboard, allowing users to independently control display segments, render numerical values, execute animations, and configure event countdowns.
  
  The firmware implements a modular, non-blocking architecture integrating hardware abstraction, wireless networking, persistent configuration storage, time synchronization, and an HTTP-based REST API. The system also supports over-the-air (OTA) firmware updates, allowing software deployments without requiring physical access to the microcontroller.
  
  ---
  
  ## Key Technical Contributions
  
  ### Embedded Firmware & Hardware Abstraction
  
  * **Low-Level GPIO Control:** Developed a custom C++ display driver managing 14 independent GPIO outputs across two seven-segment digits. Implemented batched ESP32 GPIO register operations to minimize the number of hardware writes required to update the display.
  
  * **Display Abstraction:** Engineered a segment-mask representation that allows numerical glyphs, individual segments, and complete display states to be manipulated through a unified interface.
  
  * **Non-Blocking Firmware Architecture:** Structured the firmware around a cooperative runtime loop using \`millis()\`-based scheduling, allowing networking, display animations, request handling, and power management to operate concurrently without blocking delays.
  
  ### Display Control & Animation Engine
  
  * **Custom Animation Framework:** Developed a centralized display request manager supporting four animation patterns: flashing, sequential counting, figure-eight traversal, and configurable segment blinking.
  
  * **Request Management:** Implemented a priority-based display state machine with automatic request expiration, immediate command replacement, configurable execution timeouts, and system-level connection overlays.
  
  * **Optimized GPIO Updates:** Utilized ESP32 hardware GPIO set/clear registers to update multiple display outputs in batches rather than relying on individual \`digitalWrite()\` operations.
  
  ### Networking & Full-Stack Device Control
  
  * **Wi-Fi State Management:** Implemented a non-blocking Wi-Fi connection state machine supporting automatic reconnection, connection monitoring, and trial-based credential updates that revert to previously saved credentials when new network configurations fail.
  
  * **REST API Development:** Built a lightweight HTTP server with custom JSON serialization and parsing, exposing endpoints for display control, system monitoring, configuration management, and firmware updates.
  
  * **Browser-Based Control Interface:** Developed an embedded web dashboard served directly from the ESP32, providing interactive segment controls, numerical input, animation configuration, countdown management, and real-time device diagnostics.
  
  * **Local Network Discovery:** Integrated multicast DNS (mDNS), allowing users to access the controller through a human-readable local hostname without needing to determine its assigned IP address.
  
  ### Time Synchronization & Persistent Configuration
  
  * **NTP Clock Integration:** Implemented network time synchronization with configurable POSIX timezone support and automatic synchronization retries.
  
  * **Event Countdown System:** Developed a date-based countdown engine that calculates the remaining days until a configured event using local midnight boundaries and ceiling-based day calculations.
  
  * **Non-Volatile Configuration:** Integrated ESP32 Preferences storage to persist Wi-Fi credentials, animation timing parameters, countdown settings, timezone configuration, and power-management preferences across restarts.
  
  ### Firmware Deployment & Power Management
  
  * **Over-the-Air Updates:** Integrated the ESP32 Update framework to support browser-based firmware uploads, upload progress monitoring, validation, and automatic device restarting.
  
  * **Dynamic Power Management:** Implemented configurable Wi-Fi modem sleep and CPU frequency scaling, reducing processor frequency during idle periods while maintaining network availability.
  
  * **Runtime Diagnostics:** Exposed system information through dedicated API endpoints, including processor information, memory availability, network status, firmware version, uptime, and display state.
  
  ### Software Reliability & Validation
  
  * **Input Validation:** Implemented strict validation for incoming JSON requests, numerical parameters, animation timing, network credentials, dates, and timezone configurations.
  
  * **Memory-Conscious API Design:** Developed bounded JSON serialization using fixed-size buffers and a lightweight custom JSON parser to minimize external dependencies and control memory allocation.
  
  * **Modular Software Architecture:** Separated the firmware into independent components for display control, networking, persistent storage, time synchronization, animation management, power management, and HTTP communication.
  
  [View the project on GitHub](https://github.com/kylelevy/EspTraffic_Firmware)
  `
  },
  {
    href: "https://github.com/kylelevy/DeskBuddy",
    title: "DeskBuddy",
    description:
    "A lightweight ESP32 desktop companion with a cheerful OLED face, status screens, Wi-Fi provisioning, and a local web API.",
    thumbnail: deskbuddyFace,
    images: [
      deskbuddyFace,
      deskbuddyBuild,
      deskbuddyClock,
      deskbuddyWeather,
      deskbuddyNotification,
      deskbuddyWebUi,
    ],
    stack: ["C++", "ESP32", "Python", "REST API"],
    slug: "deskbuddy",
    content:
`
# ESP32 Desktop Companion
**Embedded Systems & IoT Project**

## System Architecture & Overview
DeskBuddy is a compact desktop companion built around an ESP32-C3 and a 128×64 monochrome OLED. It combines a friendly RoboEyes animation system with useful status screens, Wi-Fi provisioning, weather and clock widgets, and a local web interface for controlling the device.

The project is split into modular firmware, a lightweight embedded Web UI, a JSON REST API, and a Python client for automation scripts, services, and webhooks.

---

## Key Technical Contributions

### Embedded Firmware & Display UI

* **Modular ESP32 Firmware:** Built the primary device software for the ESP32-C3 Super Mini, with a compatibility profile for classic ESP32 boards.

* **OLED Interface:** Integrated the SSD1306 display with a compiled monochrome UI toolkit, notification icons, temporary animation states, and an automatic RoboEyes animation playlist.

### Connectivity & Device Provisioning

* **Wi-Fi Management:** Implemented timeout-based network pairing, captive DNS setup mode, and private storage for up to three Wi-Fi networks using the ESP32's non-volatile storage.

* **Local Device Access:** Added a minimal black-and-white Web UI and local REST API for monitoring status, changing configuration, triggering animations, and displaying notifications.

### Status, Automation & Integrations

* **Clock & Weather Widgets:** Added NTP-synchronized clock screens and current weather data powered by Open-Meteo, including temperature, conditions, wind, and precipitation information.

* **Python Client:** Developed a \`deskbuddy_client\` abstraction so external scripts, services, and webhooks can interact with the device without manually constructing API requests.

### Documentation & Reliability

* **Hardware Documentation:** Documented the I²C wiring for both the ESP32-C3 and classic ESP32 profiles, including the SSD1306 display address and required Arduino dependencies.

* **Scheduled Runtime Loop:** Structured the main loop to service HTTP and DNS requests, advance Wi-Fi and NTP state, perform weather updates, expire temporary state, and refresh the OLED approximately every 83 ms.

[View the project on GitHub](https://github.com/kylelevy/DeskBuddy)
`,
  },
  {
    href: "",
    title: "AutoGPR: Autonomous Subsurface Surveying AMR",
    description:
    `A fully autonomous rover which uses ground penetrating radar to detect 
      and classify subsurface features using an unsupervised machine learning
      model. The robot is controlled and monitored using a web dashboard 
      simplified for use by someone with no technical background in robotics.`,
    thumbnail: AutoGPRThumbnail,
    images: [
      AutoGPRThumbnail, AutoGPR1, AutoGPR2, AutoGPR3, AutoGPR4, AutoGPR5, 
      AutoGPR6, AutoGPR7, AutoGPR8,
    ],
    stack: ["ROS2", "Ubuntu", "C++", "NextJS", "React", "REST API"],
    slug: "autogpr",
    content: 
`

**Mechatronics Capstone Project | Queen's University**

## System Architecture & Overview
The **AutoGPR System** is an Autonomous Mobile Robot (AMR) engineered to map, 
survey, and detect subsurface anomalies across a designated region of interest. 
The system integrates a Ground Penetrating Radar (GPR) payload with custom 
autonomy, navigation, and network-connected telemetry pipelines. Under the 
academic supervision of Dr. Joshua Marshall and Dr. Alexander Braun, the
multidisciplinary team successfully designed, assembled, and validated a 
physical prototype that fully met all stakeholder requirements.

---

## Key Technical Contributions

### Firmware & ROS 2 Hardware Abstraction

* **Microcontroller Firmware:** Authored native C++ firmware for ESP32 
microcontrollers to handle low-level sensor interfaces and hardware-level 
communication.

* **ROS 2 Humble Driver Development:** Developed custom ROS 2 driver nodes to 
interface directly with the GPR hardware, establishing low-latency data 
acquisition pipelines and reliable hardware-in-the-loop (HIL) communication.

### State Estimation, Fusion & Custom Navigation

* **Robust State Estimation:** Implemented the \`robot_localization\` package 
utilizing an Unscented Kalman Filter (UKF) to fuse high-frequency 
proprioceptive data (wheel odometry, IMU) and low-frequency extroceptive (GPS) 
data for accurate, drift-reduced robot pose estimation.

* **Custom Coverage Path Planning (CPP):** Designed and deployed a custom 
grid-search coverage algorithm optimized with rounded turns (spline/clothoid 
based trajectory smoothing) to maintain constant velocity and prevent wheel 
slippage during GPR scanning passes.

### ML Data Pipelines & Unsupervised Anomaly Detection

* **Deep Feature Extraction:** Engineered an end-to-end signal processing 
pipeline featuring a Convolutional Autoencoder neural network to compress raw, 
high-dimensional GPR B-scans into dense, low-dimensional latent space 
representations.

* **Dimensionality Reduction & Anomaly Scoring:** Applied Principal Component 
Analysis (PCA) to the encoded latent representations to isolate the dimensions 
with the highest variance. This allowed the system to perform unsupervised, 
real-time anomaly detection and flag subsurface structural deviations without 
requiring pre-labeled environmental data.

### Full-Stack Telemetry & Human-Robot Interface (HRI)

* **Bidirectional Web Communication:** Built a dual-channel communication 
architecture using REST APIs for configuration, state changes, and command 
execution, alongside WebSockets for high-frequency, real-time telemetry 
streaming and map updates.

* **Modern Frontend Control Panel:** Developed a responsive web interface using 
Next.js and React to display real-time 2D/3D visualizations of GPR scans, 
spatial telemetry, and system diagnostics to the end user.
`,
  },
  {
    href: "",
    title: "HomeLab",
    description:
      "A personal server for self hosting various apps and services.",
    thumbnail: homelabThumbnail,
    images: [homelabThumbnail],
    stack: ["Ubuntu", "Bash", "Docker", "VPN", "NAS", "NGINX"],
    slug: "homelab",
    content: 
`
# Geo-Distributed Home Lab & DevOps Sandbox
**Personal Infrastructure & Systems Engineering Project**

## System Architecture & Overview

This project is a high-availability, geo-distributed home lab environment 
designed as an active sandbox for exploring DevOps methodologies, systems 
administration, and network architecture. Spanning multiple hardware nodes 
across geographically distinct locations in Toronto, the infrastructure utilizes 
high-density storage arrays, redundant storage methods, secure overlay mesh 
networks, and containerized application delivery. The environment serves as a 
resilient playground for testing enterprise-grade configuration management, 
secure reverse-proxy routing, and secure storage replication.

---

## Key Technical Contributions

### Hybrid Storage & Node Virtualization

* **TrueNAS SCALE Deployment:** Provisioned and maintained a multi-node storage 
network utilizing TrueNAS SCALE as the base operating system, leveraging ZFS 
file systems for data integrity, dataset pool management, and redundant 
snapshots.

* **Bare-Metal & Hypervisor Administration:** Configured local hardware nodes to 
optimize resource allocation, memory caching, and storage utilization across 
physically separated environments.

### Geo-Distributed Networking & Access Security

* **Mesh VPN Overlay:** Implemented a secure, peer-to-peer mesh VPN network to 
bridge geographically isolated nodes, establishing a unified, low-latency 
private local network (LAN) accessible from any external client.

* **Edge Routing & Ingress Management:** Architected secure, public-facing entry 
points utilizing Cloudflare Tunnels to bypass CGNAT (Carrier-Grade NAT) and 
establish encrypted, port-forwardless web routing for self-hosted apps.

### Containerization & Application Delivery

* **Containerized Microservices:** Deployed and managed a suite of web 
applications and infrastructure services using Docker containers, optimizing 
resource footprints and ensuring isolated environments.

* **Reverse Proxy & Traffic Shaping:** Structured traffic routing, SSL/TLS 
certificate automation, and local DNS resolution within the container network 
to ensure seamless internal and external application access.

### DevOps Workflows & Continuous Testing
* **Infrastructure as Play:** Leveraged the sandbox to manually simulate 
hardware failures, test network routing recovery, evaluate backup orchestration 
strategies, and validate new service rollouts prior to production deployment.
`,
  },
  {
    href: "",
    title: "6-DOF Robotic Manipulator",
    description:
      "A low level firmware to control a 6-DOF manipulator using an ESP32 microcontroller.",
    thumbnail: sixdofThumbnail,
    images: [sixdofThumbnail],
    stack: ["C", "C++", "Python", "ROS2"],
    slug: "6dof_robot",
    content: 
`
I am currently developing a library for my six-degree-of-freedom robotic
manipulator, which controls the robot, calculates its forward and inverse, 
kinematics, and runs using ROS for high level controls and path planning.
`
   ,
  },
  {
    href: "",
    title: "Search and Rescue Rover",
    description:
      "An semi-autonomous search and rescue rover used to complete an obstacle course and maneuver a payload.",
    thumbnail: SaRRobotThumbnail,
    images: [SaRRobotThumbnail, SaRRobot2],
    stack: ["C", "C++", "Python"],
    slug: "sarRover",
    content: 
`
# Semi-Autonomous Mobile Robot & Remote Manipulator Platform
**Robotics Systems Engineering Project**

## System Architecture & Overview

This project involved the co-development of a mobile robotic platform designed 
for hybrid autonomous navigation and remote manual manipulation. The system 
was engineered to traverse complex environments independently and switch to a 
teleoperated control scheme for high-precision object manipulation.

---

## Key Technical Contributions

### Mechanical Design & Manipulation

* **Manipulator Engineering:** Designed the mechanical linkages and end-effector 
mechanisms for the robot manipulator, selecting appropriate materials and 
actuators to meet specific payload lifting and kinematic reach requirements.

### Electrical Systems & Power Distribution

* **Electrical Integration:** Developed the complete electrical distribution 
system, implementing custom power regulation, signal isolation, and circuit 
protection to ensure reliable operation of all onboard logic and actuators.

### Wireless Communication Protocols

* **Teleoperation Links:** Established robust wireless communication channels 
between the remote base station and the mobile robot to support bidirectional 
control inputs and low-latency feedback streaming.

### Control Systems & Navigation Algorithms

* **Motion Control:** Authored control loops for precise motor actuation and 
implemented navigation algorithms to enable autonomous trajectory tracking 
and situational obstacle avoidance during the untethered mapping phase.
`,
  },
  {
    href: "",
    title: "Autonomous CO2 Monitoring System",
    description:
      "A mobile robot used to map, navigate, and report on CO2 levels in an indoor environment.",
    thumbnail: CO2RobotThumbnail,
    images: [CO2RobotThumbnail, CO2Robot2, CO2Robot3],
    stack: ["C", "C++", "Python", "ROS"],
    slug: "CO2Robot",
    content: 
`
# Autonomous Air Quality Monitoring Mobile Robot
**Collaborative Robotics Systems Engineering Project**

## System Architecture & Overview
This project involved the collaborative development of an autonomous mobile 
robot designed to map indoor air quality and detect environmental carbon dioxide 
thresholds. The system was engineered to monitor and localize spatial gas 
concentrations in real-time to ensure municipal and occupational safety.

---

## Key Technical Contributions

### Embedded Middleware & Hardware Integration

* **ROS Integration:** Utilized the Robot Operating System framework to establish 
robust communication pipelines between a Raspberry Pi single-board computer and 
an Arduino microcontroller.

* **Sensor Abstraction:** Wrote custom nodes to read, process, and publish raw 
air quality data from the onboard carbon dioxide sensors to the primary robot 
coordinate frames.

### Autonomous Navigation & Laser Mapping

* **LiDAR Navigation:** Designed and implemented autonomous path planning and 
obstacle avoidance algorithms utilizing high-frequency laser scan data from the 
onboard LiDAR sensor.

* **Spatial Localization:** Integrated distance readings to map the environment, 
ensuring complete coverage of the target area while correlating carbon dioxide 
points with specific spatial coordinates.
`,
  },
  {
    href: "",
    title: "N.E.A.T. PONG",
    description:
      "A demonstration of the use of the NEAT genetic algorithm in the application of playing pong.",
    thumbnail: neatThumbnail,
    images: [pongDemo],
    stack: ["Python"],
    slug: "neatPong",
    content: 
`
This program uses NeuroEvolution of Augmenting Topologies (NEAT), 
a genetic algorithm which has a neural network play pong and uses 
renforcement learning to train it how to get better at the game. 
Upon testing, the program was able to best its human counterpart 
98.2% of the time from a sample size of over 100 games. This program 
is based on the work of Kenneth O. Stanley and 
[this]("https://neat-python.readthedocs.io/en/latest/neat_overview.html")
library made using his research.
`,
  },
  {
    href: "",
    title: "Template Maker",
    description:
      "A program which automates the process of making worksheets.",
    thumbnail: templateMakerThumbnail,
    images: [templateMakerThumbnail, templateMaker2],
    stack: ["Python", "Latex"],
    slug: "templateMaker",
    content: 
`
In the summer of 2022, I was a teacher of grade 11 physics. When teaching
this class, my students wanted worksheets faster than I could make them. 
I decided to automate that process using Python. I created a scipt which 
can take a word problem and generate variations of the problem which alter 
the numbers in the question. It then compiles all the answers into a 
key and prints it on the back of the document. This project leveraged LaTeX 
to compile the documents and saved me countless hours of copying and pasting 
the same question and recalculating the new answers by hand.
`,
  },
];
