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
skinparam rectangle<<Application>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Customer\\n\\nThe regular customer of the system" <<Customer>> as Customer
rectangle "==Web application" <<Application>> as Application

Customer .[#8D8D8D,thickness=2].> Application : <color:#8D8D8D>enjoys our product
@enduml
`;case`application`:return`@startuml
title "Web application"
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
skinparam rectangle<<ApplicationUi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationLab>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationBackend>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationQueue>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationS3>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationDb>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationCheckpoints_db>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationLangfuse>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationSentry>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Customer\\n\\nThe regular customer of the system" <<Customer>> as Customer
rectangle "Web application" <<Application>> as Application {
  skinparam RectangleBorderColor<<Application>> #3b82f6
  skinparam RectangleFontColor<<Application>> #3b82f6
  skinparam RectangleBorderStyle<<Application>> dashed

  rectangle "==Frontend" <<ApplicationUi>> as ApplicationUi
  rectangle "==ML metrics lab\\n\\nsrc/metrics" <<ApplicationLab>> as ApplicationLab
  rectangle "==Backend" <<ApplicationBackend>> as ApplicationBackend
  rectangle "==Message Queue" <<ApplicationQueue>> as ApplicationQueue
  rectangle "==Object storage" <<ApplicationS3>> as ApplicationS3
  rectangle "==Application Database" <<ApplicationDb>> as ApplicationDb
  rectangle "==Checkpoints Database" <<ApplicationCheckpoints_db>> as ApplicationCheckpoints_db
  rectangle "==LangFuse" <<ApplicationLangfuse>> as ApplicationLangfuse
  rectangle "==Sentry" <<ApplicationSentry>> as ApplicationSentry
}

Customer .[#8D8D8D,thickness=2].> ApplicationUi : <color:#8D8D8D>opens in browser
ApplicationUi .[#8D8D8D,thickness=2].> ApplicationBackend : <color:#8D8D8D>Fetches info vie REST API\\n<color:#8D8D8D>Exchange messages via WebSockets
ApplicationUi .[#8D8D8D,thickness=2].> ApplicationS3 : <color:#8D8D8D>Downloads/Uploads files via HTTP
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationQueue : <color:#8D8D8D>Exchange messages via AMQP
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationS3 : <color:#8D8D8D>Requests presigned links via HTTP S3 api
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationDb : <color:#8D8D8D>Fetch/Save applicaitons data
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationCheckpoints_db : <color:#8D8D8D>Fetch/Save agent state
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationLangfuse : <color:#8D8D8D>Sends traces
ApplicationBackend .[#8D8D8D,thickness=2].> ApplicationSentry : <color:#8D8D8D>Sends traces
ApplicationLab .[#8D8D8D,thickness=2].> ApplicationLangfuse : <color:#8D8D8D>Fetch/Save datasets/experiments
@enduml
`;case`backend`:return`@startuml
title "Backend"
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

skinparam rectangle<<ApplicationBackendCore>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationBackendUsers>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationBackendMessages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<ApplicationBackendReceipts>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Backend" <<ApplicationBackend>> as ApplicationBackend {
  skinparam RectangleBorderColor<<ApplicationBackend>> #3b82f6
  skinparam RectangleFontColor<<ApplicationBackend>> #3b82f6
  skinparam RectangleBorderStyle<<ApplicationBackend>> dashed

  rectangle "==core\\n\\nsrc/core/" <<ApplicationBackendCore>> as ApplicationBackendCore
  rectangle "==users\\n\\nsrc/users/" <<ApplicationBackendUsers>> as ApplicationBackendUsers
  rectangle "==messages\\n\\nsrc/messages/" <<ApplicationBackendMessages>> as ApplicationBackendMessages
  rectangle "==receipts\\n\\nsrc/receipts/" <<ApplicationBackendReceipts>> as ApplicationBackendReceipts
}
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};