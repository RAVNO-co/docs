var e=e=>{switch(e){case`index`:return`---
title: "Landscape view"
---
graph TB
  Customer@{ shape: rectangle, label: "Customer" }
  Application@{ shape: rectangle, label: "Web application" }
  Customer -. "\`enjoys our product\`" .-> Application
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Customer,Application primary
  linkStyle 0 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`application`:return`---
title: "Web application"
---
graph TB
  Customer@{ shape: rectangle, label: "Customer" }
  subgraph Application["\`Web application\`"]
    Application.Ui@{ shape: rectangle, label: "Frontend" }
    Application.Lab@{ shape: rectangle, label: "ML metrics lab" }
    Application.Backend@{ shape: rectangle, label: "Backend" }
    Application.Queue@{ shape: rectangle, label: "Message Queue" }
    Application.S3@{ shape: rectangle, label: "Object storage" }
    Application.Db@{ shape: rectangle, label: "Application Database" }
    Application.Checkpoints_db@{ shape: rectangle, label: "Checkpoints Database" }
    Application.Langfuse@{ shape: rectangle, label: "LangFuse" }
    Application.Sentry@{ shape: rectangle, label: "Sentry" }
  end
  Customer -. "\`opens in browser\`" .-> Application.Ui
  Application.Ui -. "\`Fetches info vie REST API
Exchange messages via WebSockets\`" .-> Application.Backend
  Application.Ui -. "\`Downloads/Uploads files via HTTP\`" .-> Application.S3
  Application.Backend -. "\`Exchange messages via AMQP\`" .-> Application.Queue
  Application.Backend -. "\`Requests presigned links via HTTP S3 api\`" .-> Application.S3
  Application.Backend -. "\`Fetch/Save applicaitons data\`" .-> Application.Db
  Application.Backend -. "\`Fetch/Save agent state\`" .-> Application.Checkpoints_db
  Application.Backend -. "\`Sends traces\`" .-> Application.Langfuse
  Application.Backend -. "\`Sends traces\`" .-> Application.Sentry
  Application.Lab -. "\`Fetch/Save datasets/experiments\`" .-> Application.Langfuse
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Customer muted
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Application.Ui,Application.Lab,Application.Backend,Application.Queue,Application.S3,Application.Db,Application.Checkpoints_db,Application.Langfuse,Application.Sentry primary
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`backend`:return`---
title: "Backend"
---
graph TB
  subgraph ApplicationBackend["\`Backend\`"]
    ApplicationBackend.Core@{ shape: rectangle, label: "core" }
    ApplicationBackend.Users@{ shape: rectangle, label: "users" }
    ApplicationBackend.Messages@{ shape: rectangle, label: "messages" }
    ApplicationBackend.Receipts@{ shape: rectangle, label: "receipts" }
  end
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class ApplicationBackend.Core,ApplicationBackend.Users,ApplicationBackend.Messages,ApplicationBackend.Receipts primary
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};