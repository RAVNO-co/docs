var e=e=>{switch(e){case`index`:return`@startuml
title "Landscape view"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Customer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Saas>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Customer\\n\\nThe regular customer of the system" <<Customer>> as Customer
rectangle "==Our SaaS" <<Saas>> as Saas

Customer .[#8D8D8D,thickness=2].> Saas : <color:#8D8D8D>enjoys our product
@enduml
`;case`saas`:return`@startuml
title "Our SaaS"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Customer>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<SaasUi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasLab>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasBackend>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasQueue>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasS3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasDb>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasCheckpoints_db>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasLangfuse>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<SaasSentry>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Customer\\n\\nThe regular customer of the system" <<Customer>> as Customer
rectangle "Our SaaS" <<Saas>> as Saas {
  skinparam RectangleBorderColor<<Saas>> #3b82f6
  skinparam RectangleFontColor<<Saas>> #3b82f6
  skinparam RectangleBorderStyle<<Saas>> dashed

  rectangle "==Frontend" <<SaasUi>> as SaasUi
  rectangle "==ML metrics lab\\n\\nsrc/metrics" <<SaasLab>> as SaasLab
  rectangle "==Backend Services" <<SaasBackend>> as SaasBackend
  rectangle "==Message Queue" <<SaasQueue>> as SaasQueue
  rectangle "==Object storage" <<SaasS3>> as SaasS3
  rectangle "==Application Database" <<SaasDb>> as SaasDb
  rectangle "==Checkpoints Database" <<SaasCheckpoints_db>> as SaasCheckpoints_db
  rectangle "==LangFuse" <<SaasLangfuse>> as SaasLangfuse
  rectangle "==Sentry" <<SaasSentry>> as SaasSentry
}

Customer .[#8D8D8D,thickness=2].> SaasUi : <color:#8D8D8D>opens in browser
SaasUi .[#8D8D8D,thickness=2].> SaasBackend : <color:#8D8D8D>Fetches info vie REST API\\n<color:#8D8D8D>Exchange messages via WebSockets
SaasUi .[#8D8D8D,thickness=2].> SaasS3 : <color:#8D8D8D>Downloads/Uploads files via HTTP
SaasBackend .[#8D8D8D,thickness=2].> SaasQueue : <color:#8D8D8D>Exchange messages via AMQP
SaasBackend .[#8D8D8D,thickness=2].> SaasS3 : <color:#8D8D8D>Requests presigned links via HTTP S3 api
SaasBackend .[#8D8D8D,thickness=2].> SaasDb : <color:#8D8D8D>Fetch/Save applicaitons data
SaasBackend .[#8D8D8D,thickness=2].> SaasCheckpoints_db : <color:#8D8D8D>Fetch/Save agent state
SaasBackend .[#8D8D8D,thickness=2].> SaasLangfuse : <color:#8D8D8D>Sends traces
SaasBackend .[#8D8D8D,thickness=2].> SaasSentry : <color:#8D8D8D>Sends traces
SaasLab .[#8D8D8D,thickness=2].> SaasLangfuse : <color:#8D8D8D>Fetch/Save datasets/experiments
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};