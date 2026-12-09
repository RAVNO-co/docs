var e=e=>{switch(e){case`index`:return`direction: down

"Customer": {
  label: "Customer"
}
"Application": {
  label: "Web application"
}

"Customer" -> "Application": "enjoys our product"
`;case`application`:return`direction: down

"Customer": {
  label: "Customer"
}
"Application": {
  label: "Web application"

  "Ui": {
    label: "Frontend"
  }
  "Lab": {
    label: "ML metrics lab"
  }
  "Backend": {
    label: "Backend"
  }
  "Queue": {
    label: "Message Queue"
  }
  "S3": {
    label: "Object storage"
  }
  "Db": {
    label: "Application Database"
  }
  "Checkpoints_db": {
    label: "Checkpoints Database"
  }
  "Langfuse": {
    label: "LangFuse"
  }
  "Sentry": {
    label: "Sentry"
  }
}

"Customer" -> "Application"."Ui": "opens in browser"
"Application"."Ui" -> "Application"."Backend": "Fetches info vie REST API\\nExchange messages via WebSockets"
"Application"."Ui" -> "Application"."S3": "Downloads/Uploads files via HTTP"
"Application"."Backend" -> "Application"."Queue": "Exchange messages via AMQP"
"Application"."Backend" -> "Application"."S3": "Requests presigned links via HTTP S3 api"
"Application"."Backend" -> "Application"."Db": "Fetch/Save applicaitons data"
"Application"."Backend" -> "Application"."Checkpoints_db": "Fetch/Save agent state"
"Application"."Backend" -> "Application"."Langfuse": "Sends traces"
"Application"."Backend" -> "Application"."Sentry": "Sends traces"
"Application"."Lab" -> "Application"."Langfuse": "Fetch/Save datasets/experiments"
`;case`backend`:return`direction: down

"ApplicationBackend": {
  label: "Backend"

  "Core": {
    label: "core"
  }
  "Users": {
    label: "users"
  }
  "Messages": {
    label: "messages"
  }
  "Receipts": {
    label: "receipts"
  }
}
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};