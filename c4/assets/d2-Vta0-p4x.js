var e=e=>{switch(e){case`index`:return`direction: down

"Customer": {
  label: "Customer"
}
"Saas": {
  label: "Our SaaS"
}

"Customer" -> "Saas": "enjoys our product"
`;case`saas`:return`direction: down

"Customer": {
  label: "Customer"
}
"Saas": {
  label: "Our SaaS"

  "Ui": {
    label: "Frontend"
  }
  "Lab": {
    label: "ML metrics lab"
  }
  "Backend": {
    label: "Backend Services"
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

"Customer" -> "Saas"."Ui": "opens in browser"
"Saas"."Ui" -> "Saas"."Backend": "Fetches info vie REST API\\nExchange messages via WebSockets"
"Saas"."Ui" -> "Saas"."S3": "Downloads/Uploads files via HTTP"
"Saas"."Backend" -> "Saas"."Queue": "Exchange messages via AMQP"
"Saas"."Backend" -> "Saas"."S3": "Requests presigned links via HTTP S3 api"
"Saas"."Backend" -> "Saas"."Db": "Fetch/Save applicaitons data"
"Saas"."Backend" -> "Saas"."Checkpoints_db": "Fetch/Save agent state"
"Saas"."Backend" -> "Saas"."Langfuse": "Sends traces"
"Saas"."Backend" -> "Saas"."Sentry": "Sends traces"
"Saas"."Lab" -> "Saas"."Langfuse": "Fetch/Save datasets/experiments"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};