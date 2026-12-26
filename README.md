# Jeremy Huhta

Data engineering, machine learning, and embedded systems

I build systems that turn sensor readings and operational data into models, dashboards, and tools people can use.

[GitHub](https://github.com/jehuhta) · [LinkedIn](https://www.linkedin.com/in/jeremy-huhta/)

## Projects

### [Bunnycam](https://github.com/jehuhta/Bunnycam__Rabbit_Monitoring_System)

*Computer vision · Raspberry Pi 5 · ESP32 · ONNX*

A self-hosted system for tracking two pet rabbits’ litter-box visits. Two ESP32 cameras send snapshots to a Raspberry Pi 5, where a pilot detector identifies rabbits and a browser dashboard shows recent activity and observed visit durations.

I built the workflow from capture to model deployment. The browser tools let me review detections, label frames, and export training datasets. After training on a desktop, I can upload an ONNX model and assign it to either camera.

![Bunnycam Retro Pixel dashboard with mock bunny frames in both camera previews](assets/img/bunnycam-dashboard.webp)
![Bunnycam Retro Pixel annotation editor showing demo rabbit labels](assets/img/bunnycam-annotator.png)
![Bunnycam Retro Pixel filters for camera, time range, and model confidence](assets/img/bunnycam-filters.png)
![Bunnycam Retro Pixel scatterplot showing demo visits by elapsed time and duration for Aune and Dippi](assets/img/bunnycam-scatterplot.webp)

### [Frostbumps Job Queue Prototype](https://github.com/jehuhta/Frostbumps-Job-Queue-Prototype)

*Data engineering · Machine learning · SQLite · Streamlit*

A prototype that replays road-scanner recordings and flags stretches where the model predicts frost bumps. A Python worker pulls recordings from a SQLite-backed FIFO queue, cleans the sensor data, builds features, and saves predictions for inspection.

The queue uses content hashes to skip duplicate recordings and requeues stalled jobs so a worker can retry them. A Streamlit dashboard shows queue status, recording warnings, and flagged road segments on a map.

![Frostbumps prototype architecture showing the recording generator, parallel workers, job queue, dashboard, and ntfy monitoring](assets/img/frostbumps-pipeline.webp)
![Frostbumps worker slide showing FIFO job claiming, file deduplication, and model inference](assets/img/frostbumps-workers.webp)
![Frostbumps model evaluation slide with classification metrics, a confusion matrix, and false positives](assets/img/frostbumps-model-testing.webp)
![Proposed Frostbumps cloud deployment with PostgreSQL, blob storage, Docker, and Kubernetes](assets/img/frostbumps-deployment.webp)

The proposed deployment uses PostgreSQL and blob storage to share data across machines, with Docker containers running on Kubernetes.

### [Autonomous Outdoor Rover](https://github.com/jehuhta/Autonomous_Rover_Outdoor)

*Robotics · Embedded systems · GPS navigation*

A student-built rover that follows GPS waypoints on outdoor terrain. It combines embedded hardware, sensor telemetry, and modular navigation software designed to support future LiDAR, SLAM, and computer vision work.

[![Rover system architecture showing PX4, the Raspberry Pi 5 companion computer, sensors, and QGroundControl](assets/img/outdoor-rover-architecture.webp)](assets/img/outdoor-rover-architecture.webp)

<video class="project-video" controls playsinline preload="none" width="478" height="850" poster="assets/img/outdoor-rover-video-thumbnail.webp" aria-label="Outdoor rover driving demonstration">
  <source src="assets/video/outdoor-rover-demo.mp4" type="video/mp4">
</video>

[Watch the rover demo on Google Drive](https://drive.google.com/file/d/1eCOzFyEx8hW3prvHlIMfsB_pQN1z7qxf/view)

![Cover of the Gazebo, QGroundControl, and PX4 SITL setup guide for Windows](assets/img/outdoor-rover-setup-guide.webp)

### [Electricity Meter Anomaly Pipeline](https://github.com/jehuhta/Electricity_Meter_Anomaly_Pipeline)

*ETL · Smart metering · Azure · Power BI*

A prototype that validates electricity readings from Landis+Gyr AIM and Linkware Generis before transmission to Finland’s Datahub. It uses interpolation and extrapolation to estimate anomalous readings, with the Finnish Principles of Electricity Metering 2024 as a reference. A Power BI dashboard tracks anomalies and pipeline telemetry.

![Electricity meter dashboard comparing readings across validation and estimation stages](assets/img/meter-pipeline.webp)
![Power BI overview comparing anomalous meter readings before and after estimation](assets/img/meter-overview.webp)
![Normal-day estimation example excluding a historical reading taken on a holiday](assets/img/meter-normal-day-estimation.webp)
[![Read the electricity meter validation and estimation documentation](assets/img/meter-documentation.webp)](https://docs.google.com/document/d/1OtizuEtqRzg5TBr8MwwEvUi5YeFXeIFcpfQGk8foo-I/edit?usp=sharing)

### [NYC Taxi Trips and Demand Forecasting](https://github.com/jehuhta/taxi_trips_project)

*Data engineering · Databricks · Delta Lake · Power BI*

I built a Databricks lakehouse that combines NYC Green Taxi trip records with calendar and taxi-zone data. A random forest regressor forecasts daily pickup counts by taxi zone, and a Power BI map lets users explore those forecasts by date and borough.

![Power BI map of forecast NYC green taxi trips with date and borough filters](assets/img/nyc-taxi-dashboard.webp)
![Dimensional model linking date and borough dimensions to trip and forecast facts](assets/img/nyc-taxi-data-model.webp)
![Databricks orchestration workflow connecting ingestion and model notebooks to Power BI](assets/img/nyc-taxi-orchestration.webp)
[![Open the Databricks Random Forest Regressor learning diary](assets/img/nyc-taxi-learning-diary.webp)](https://docs.google.com/document/d/1vd44S6LwjXEsB4EZTeoco-jZibW6Q4Y4F33sPFp6GXU/edit?usp=sharing)

## About

I work across data engineering, machine learning, and embedded systems. I’m particularly interested in the parts that connect them, from data quality and model evaluation to deployment and monitoring.

- **Data engineering and analytics** · Python, pandas, NumPy, PySpark, PostgreSQL, DuckDB, Databricks, Azure, Power BI, Seaborn
- **Machine learning and applications** · Classical machine learning, computer vision, Flask, Gradio
- **Embedded systems and robotics** · Arduino C, sensor integration, Fusion 360
