**Virtual Productions and DWSIM**

*Project Source: Technical and Didactic Capabilities Analysis of the DWSIM Simulator*

The capabilities of the open-source simulator **DWSIM (v10+)** cover the key technological and pedagogical requirements of the **«Virtual Productions» (VP)** project. Flexibility, Python API integration, artificial intelligence tools, and the absence of licensing restrictions make DWSIM the ideal physicochemical engine for implementing the 5-block functional architecture of the VP platform.

**1\. Provisioning Block 1: Modeling Industrial Equipment Parameters**

* **35+ Process Modules (Unit Operations):** DWSIM enables modeling chemical reactors (CSTR, PFR, equilibrium), distillation and absorption columns, heat exchangers, compressors, pumps, and detailed hydraulic and thermal calculations of pipelines.  
* **Rigor Thermodynamics:** The inclusion of over 120,000 NIST ThermoML phase equilibrium data points, equations of state (Peng-Robinson, SRK, PC-SAFT), and activity coefficient models (NRTL, UNIQUAC, Electrolytes) guarantees realistic mass and energy balance calculations.  
* **Steady-State and Dynamic Modeling:** Switching between steady-state mode calculations and dynamic simulation over time allows studying startup procedures, transient processes, and emergency shutdown system operations.

**2\. Provisioning Block 2: Control Emulation and Historian (SCADA)**

* **Built-in Controllers and Didactic Trainer:** DWSIM features PID controllers, Model Predictive Control (MPC), logic blocks, event schedulers, and an Operator Training Simulator (OTS) module with faceplates and equipment status indicators.  
* **Industrial Integration via OPC UA:** Thanks to the OPC UA Client Plugin, DWSIM simulation data can be streamed in real-time to external emulated SCADA systems for sensor data acquisition and automatic regulation.

**3\. Provisioning Block 3: Data Analytics, AI, and Machine Learning**

* **Built-in AI Tools (AI Assistant & AI Insights):** DWSIM provides automated mass-energy balance consistency checks, bottleneck detection, and equipment efficiency evaluation.  
* **Neural Networks and Convergence Acceleration:** The AI Convergence Enhancer (ACE) tool utilizes Artificial Neural Networks (ANN) to accelerate phase and flash calculations.  
* **Environmental and Economic Assessment (LCA & TEA):** Automated calculation of CAPEX/OPEX, NPV, and environmental impact categories (GWP, acidification, water consumption) aligns with the environmental and economic analysis tasks of the project.

**4\. Provisioning Blocks 4 and 5: Web Interface (UI), MCP Server, and Microservices**

* **DWSIM as a Headless Backend via MCP Server:** DWSIM supports the Model Context Protocol (MCP) Server, as well as Python, .NET, and COM Automation APIs. This enables deploying the simulator in containerized Docker environments and utilizing it as a computational core for external role-based web user interfaces (UI dashboards for chemical engineers, automation specialists, and environmental experts).

**Role Distribution in Training "T-Shaped" Engineers (M.Sc.)**

| Master's Program | Application of DWSIM Capabilities in the Virtual Productions Project |
| :---- | :---- |
| **M.Sc. in Chemical Engineering** | Configuring thermodynamics, calculating reactors/columns, degrees of freedom analysis (FlowSheetCheck), and environmental/economic evaluation (LCA/TEA). |
| **M.Sc. in Process Automation Engineering** | Tuning PID/MPC controllers in DWSIM, establishing SCADA connections via OPC UA, and optimizing operating modes via Python API. |
| **M.Sc. in Information Systems & Security** | Containerizing DWSIM MCP Server in Docker, building role-based UI dashboards (Full-Stack), and securing inter-block data exchange. |

