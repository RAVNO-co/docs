var e=e=>{switch(e){case`index`:return`---
title: "Landscape view"
---
graph TB
  Customer@{ shape: rectangle, label: "Customer" }
  Saas@{ shape: rectangle, label: "Our SaaS" }
  Customer -. "\`enjoys our product\`" .-> Saas
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Customer,Saas primary
  linkStyle 0 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`saas`:return`---
title: "Our SaaS"
---
graph TB
  Customer@{ shape: rectangle, label: "Customer" }
  subgraph Saas["\`Our SaaS\`"]
    Saas.Ui@{ shape: rectangle, label: "Frontend" }
    Saas.Lab@{ shape: rectangle, label: "ML metrics lab" }
    Saas.Backend@{ shape: rectangle, label: "Backend Services" }
    Saas.Queue@{ shape: rectangle, label: "Message Queue" }
    Saas.S3@{ shape: rectangle, label: "Object storage" }
    Saas.Db@{ shape: rectangle, label: "Application Database" }
    Saas.Checkpoints_db@{ shape: rectangle, label: "Checkpoints Database" }
    Saas.Langfuse@{ shape: rectangle, label: "LangFuse" }
    Saas.Sentry@{ shape: rectangle, label: "Sentry" }
  end
  Customer -. "\`opens in browser\`" .-> Saas.Ui
  Saas.Ui -. "\`Fetches info vie REST API
Exchange messages via WebSockets\`" .-> Saas.Backend
  Saas.Ui -. "\`Downloads/Uploads files via HTTP\`" .-> Saas.S3
  Saas.Backend -. "\`Exchange messages via AMQP\`" .-> Saas.Queue
  Saas.Backend -. "\`Requests presigned links via HTTP S3 api\`" .-> Saas.S3
  Saas.Backend -. "\`Fetch/Save applicaitons data\`" .-> Saas.Db
  Saas.Backend -. "\`Fetch/Save agent state\`" .-> Saas.Checkpoints_db
  Saas.Backend -. "\`Sends traces\`" .-> Saas.Langfuse
  Saas.Backend -. "\`Sends traces\`" .-> Saas.Sentry
  Saas.Lab -. "\`Fetch/Save datasets/experiments\`" .-> Saas.Langfuse
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Customer muted
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Saas.Ui,Saas.Lab,Saas.Backend,Saas.Queue,Saas.S3,Saas.Db,Saas.Checkpoints_db,Saas.Langfuse,Saas.Sentry primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};