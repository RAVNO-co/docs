var e=e=>{switch(e){case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    customer [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Customer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The regular customer of the system</FONT></TD></TR></TABLE>>,
        likec4_id=customer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    application [fixedsize=true,
        height=2.5,
        label=<<FONT POINT-SIZE="20">Web application</FONT>>,
        likec4_id=application,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    customer -> application [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="130" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enjoys our product</FONT></TD></TR></TABLE>>,
        likec4_id=oyjgac,
        style=dashed];
}
`;case`application`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=application,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_application {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>WEB APPLICATION</B></FONT>>,
            likec4_depth=1,
            likec4_id=application,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        ui [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Frontend</FONT>>,
            likec4_id="application.ui",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        lab [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ML metrics lab</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">src/metrics</FONT></TD></TR></TABLE>>,
            likec4_id="application.lab",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        backend [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Backend</FONT>>,
            likec4_id="application.backend",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        queue [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Message Queue</FONT>>,
            likec4_id="application.queue",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        s3 [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Object storage</FONT>>,
            likec4_id="application.s3",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        db [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Application Database</FONT>>,
            likec4_id="application.db",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        checkpoints_db [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Checkpoints Database</FONT>>,
            likec4_id="application.checkpoints_db",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        langfuse [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">LangFuse</FONT>>,
            likec4_id="application.langfuse",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        sentry [fixedsize=true,
            height=2.5,
            label=<<FONT POINT-SIZE="20">Sentry</FONT>>,
            likec4_id="application.sentry",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    customer [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Customer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The regular customer of the system</FONT></TD></TR></TABLE>>,
        likec4_id=customer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    customer -> ui [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="120" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">opens in browser</FONT></TD></TR></TABLE>>,
        likec4_id="1on425i",
        minlen=1,
        style=dashed];
    ui -> backend [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Fetches info vie REST API<BR/>Exchange messages<BR/>via WebSockets</FONT></TD></TR></TABLE>>,
        likec4_id=sgynf6,
        style=dashed,
        weight=2];
    ui -> s3 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Downloads/Uploads files via HTTP</FONT></TD></TR></TABLE>>,
        likec4_id=dtwv9y,
        style=dashed,
        weight=2];
    lab -> langfuse [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="224" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Fetch/Save datasets/experiments</FONT></TD></TR></TABLE>>,
        likec4_id="7wtnr8",
        minlen=1,
        style=dashed];
    backend -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="202" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Exchange messages via AMQP</FONT></TD></TR></TABLE>>,
        likec4_id="163forj",
        minlen=1,
        style=dashed];
    backend -> s3 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="143" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Requests presigned<BR/>links via HTTP S3 api</FONT></TD></TR></TABLE>>,
        likec4_id=sfomku,
        style=dashed];
    backend -> db [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Fetch/Save applicaitons data</FONT></TD></TR></TABLE>>,
        likec4_id=sfom7c,
        minlen=1,
        style=dashed];
    backend -> checkpoints_db [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Fetch/Save agent state</FONT></TD></TR></TABLE>>,
        likec4_id="1vos10u",
        minlen=1,
        style=dashed];
    backend -> langfuse [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="93" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Sends traces</FONT></TD></TR></TABLE>>,
        likec4_id="10ircgf",
        style=dashed];
    backend -> sentry [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="93" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Sends traces</FONT></TD></TR></TABLE>>,
        likec4_id="102fp8p",
        minlen=1,
        style=dashed];
}
`;case`backend`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=backend,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_backend {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>BACKEND</B></FONT>>,
            likec4_depth=1,
            likec4_id="application.backend",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        {
            graph [rank=same];
            core [fixedsize=true,
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">core</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">src/core/</FONT></TD></TR></TABLE>>,
                likec4_id="application.backend.core",
                likec4_level=1,
                margin="0.223,0.223",
                width=4.445];
            users [fixedsize=true,
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">users</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">src/users/</FONT></TD></TR></TABLE>>,
                likec4_id="application.backend.users",
                likec4_level=1,
                margin="0.223,0.223",
                width=4.445];
        }
        {
            graph [rank=same];
            messages [fixedsize=true,
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">messages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">src/messages/</FONT></TD></TR></TABLE>>,
                likec4_id="application.backend.messages",
                likec4_level=1,
                margin="0.223,0.223",
                width=4.445];
            receipts [fixedsize=true,
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">receipts</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">src/receipts/</FONT></TD></TR></TABLE>>,
                likec4_id="application.backend.receipts",
                likec4_level=1,
                margin="0.223,0.223",
                width=4.445];
        }
        core -> messages [style=invis];
    }
    users -> receipts [style=invis];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="350pt" height="535pt"
 viewBox="0.00 0.00 350.00 535.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 520.05)">
<!-- customer -->
<g id="node1" class="node">
<title>customer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-505 0,-505 0,-325 320.04,-325 320.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="116.68" y="-418" font-family="Arial" font-size="20.00" fill="#eff6ff">Customer</text>
<text xml:space="preserve" text-anchor="start" x="42.06" y="-395" font-family="Arial" font-size="15.00" fill="#bfdbfe">The regular customer of the system</text>
</g>
<!-- application -->
<g id="node2" class="node">
<title>application</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-180 0,-180 0,0 320.04,0 320.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="88.87" y="-82" font-family="Arial" font-size="20.00" fill="#eff6ff">Web application</text>
</g>
<!-- customer&#45;&gt;application -->
<g id="edge1" class="edge">
<title>customer&#45;&gt;application</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M160.02,-325.31C160.02,-283.47 160.02,-233.39 160.02,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="162.65,-190.3 160.02,-182.8 157.4,-190.3 162.65,-190.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="160.02,-240 160.02,-265 290.02,-265 290.02,-240 160.02,-240"/>
<text xml:space="preserve" text-anchor="start" x="160.02" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">enjoys our product</text>
</g>
</g>
</svg>
`;case`application`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2596pt" height="1293pt"
 viewBox="0.00 0.00 2596.00 1293.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1278.25)">
<g id="clust1" class="cluster">
<title>cluster_application</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-990.2 2558,-990.2 2558,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-977.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WEB APPLICATION</text>
</g>
<!-- ui -->
<g id="node1" class="node">
<title>ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="462.02,-929 141.98,-929 141.98,-749 462.02,-749 462.02,-929"/>
<text xml:space="preserve" text-anchor="start" x="261.98" y="-831" font-family="Arial" font-size="20.00" fill="#eff6ff">Frontend</text>
</g>
<!-- lab -->
<g id="node2" class="node">
<title>lab</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2454.02,-929 2133.98,-929 2133.98,-749 2454.02,-749 2454.02,-929"/>
<text xml:space="preserve" text-anchor="start" x="2228.99" y="-842" font-family="Arial" font-size="20.00" fill="#eff6ff">ML metrics lab</text>
<text xml:space="preserve" text-anchor="start" x="2257.75" y="-819" font-family="Arial" font-size="15.00" fill="#bfdbfe">src/metrics</text>
</g>
<!-- backend -->
<g id="node3" class="node">
<title>backend</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="987.02,-570 666.98,-570 666.98,-390 987.02,-390 987.02,-570"/>
<text xml:space="preserve" text-anchor="start" x="788.08" y="-472" font-family="Arial" font-size="20.00" fill="#eff6ff">Backend</text>
</g>
<!-- queue -->
<g id="node4" class="node">
<title>queue</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-228 1767.98,-228 1767.98,-48 2088.02,-48 2088.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1854.62" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">Message Queue</text>
</g>
<!-- s3 -->
<g id="node5" class="node">
<title>s3</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="142.97" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">Object storage</text>
</g>
<!-- db -->
<g id="node6" class="node">
<title>db</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-228 477.98,-228 477.98,-48 798.02,-48 798.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="543.49" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">Application Database</text>
</g>
<!-- checkpoints_db -->
<g id="node7" class="node">
<title>checkpoints_db</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-228 907.98,-228 907.98,-48 1228.02,-48 1228.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="967.38" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">Checkpoints Database</text>
</g>
<!-- langfuse -->
<g id="node8" class="node">
<title>langfuse</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-228 2197.98,-228 2197.98,-48 2518.02,-48 2518.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2313.52" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">LangFuse</text>
</g>
<!-- sentry -->
<g id="node9" class="node">
<title>sentry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-228 1337.98,-228 1337.98,-48 1658.02,-48 1658.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1469.1" y="-130" font-family="Arial" font-size="20.00" fill="#eff6ff">Sentry</text>
</g>
<!-- customer -->
<g id="node10" class="node">
<title>customer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="462.02,-1263.2 141.98,-1263.2 141.98,-1083.2 462.02,-1083.2 462.02,-1263.2"/>
<text xml:space="preserve" text-anchor="start" x="258.66" y="-1176.2" font-family="Arial" font-size="20.00" fill="#f8fafc">Customer</text>
<text xml:space="preserve" text-anchor="start" x="184.04" y="-1153.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The regular customer of the system</text>
</g>
<!-- ui&#45;&gt;backend -->
<g id="edge2" class="edge">
<title>ui&#45;&gt;backend</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M432.79,-749.06C510.44,-696.26 608.84,-629.35 687.91,-575.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="689.25,-577.85 693.97,-571.46 686.29,-573.51 689.25,-577.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="595.93,-630 595.93,-689 768.93,-689 768.93,-630 595.93,-630"/>
<text xml:space="preserve" text-anchor="start" x="595.93" y="-675" font-family="Arial" font-size="14.00" fill="#c9c9c9">Fetches info vie REST API</text>
<text xml:space="preserve" text-anchor="start" x="595.93" y="-658.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Exchange messages</text>
<text xml:space="preserve" text-anchor="start" x="595.93" y="-641.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">via WebSockets</text>
</g>
<!-- ui&#45;&gt;s3 -->
<g id="edge3" class="edge">
<title>ui&#45;&gt;s3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M290.05,-749.12C272.44,-618.18 239.64,-374.26 221.29,-237.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="223.95,-237.89 220.35,-230.81 218.74,-238.59 223.95,-237.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="265.88,-467.5 265.88,-492.5 493.88,-492.5 493.88,-467.5 265.88,-467.5"/>
<text xml:space="preserve" text-anchor="start" x="265.88" y="-478.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Downloads/Uploads files via HTTP</text>
</g>
<!-- lab&#45;&gt;langfuse -->
<g id="edge4" class="edge">
<title>lab&#45;&gt;langfuse</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2302.14,-749.12C2314.11,-618.31 2336.42,-374.75 2348.91,-238.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2351.52,-238.53 2349.59,-230.82 2346.29,-238.05 2351.52,-238.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2334.44,-467.5 2334.44,-492.5 2558.44,-492.5 2558.44,-467.5 2334.44,-467.5"/>
<text xml:space="preserve" text-anchor="start" x="2334.44" y="-478.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Fetch/Save datasets/experiments</text>
</g>
<!-- backend&#45;&gt;queue -->
<g id="edge5" class="edge">
<title>backend&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M986.78,-439.72C1165.54,-394.4 1462.87,-314.87 1713,-228 1727.93,-222.81 1743.32,-217.13 1758.68,-211.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1759.37,-213.78 1765.42,-208.62 1757.47,-208.89 1759.37,-213.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1521.27,-296.5 1521.27,-321.5 1723.27,-321.5 1723.27,-296.5 1521.27,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="1521.27" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Exchange messages via AMQP</text>
</g>
<!-- backend&#45;&gt;s3 -->
<g id="edge6" class="edge">
<title>backend&#45;&gt;s3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M667.28,-415.34C610.26,-390.81 546.24,-361.15 490,-330 438.4,-301.42 384.19,-266.11 337.24,-233.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="339.01,-231.69 331.35,-229.57 336.02,-236 339.01,-231.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="490,-288 490,-330 633,-330 633,-288 490,-288"/>
<text xml:space="preserve" text-anchor="start" x="490" y="-316" font-family="Arial" font-size="14.00" fill="#c9c9c9">Requests presigned</text>
<text xml:space="preserve" text-anchor="start" x="490" y="-299.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">links via HTTP S3 api</text>
</g>
<!-- backend&#45;&gt;db -->
<g id="edge7" class="edge">
<title>backend&#45;&gt;db</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M721.17,-390.25C704.29,-371.85 688.6,-351.48 677,-330 661.9,-302.04 652.63,-268.9 646.95,-238.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="649.54,-237.73 645.67,-230.79 644.37,-238.63 649.54,-237.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="677,-296.5 677,-321.5 871,-321.5 871,-296.5 677,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="677" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Fetch/Save applicaitons data</text>
</g>
<!-- backend&#45;&gt;checkpoints_db -->
<g id="edge8" class="edge">
<title>backend&#45;&gt;checkpoints_db</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M890.01,-390.11C923.49,-342.87 964.72,-284.71 999.06,-236.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1001,-238.06 1003.19,-230.43 996.72,-235.03 1001,-238.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="961.93,-296.5 961.93,-321.5 1117.93,-321.5 1117.93,-296.5 961.93,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="961.93" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Fetch/Save agent state</text>
</g>
<!-- backend&#45;&gt;langfuse -->
<g id="edge9" class="edge">
<title>backend&#45;&gt;langfuse</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M987,-462.57C1238.3,-433.65 1738.57,-363.46 2143,-228 2157.91,-223.01 2173.26,-217.47 2188.56,-211.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2189.18,-214.25 2195.25,-209.12 2187.31,-209.35 2189.18,-214.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1933.29,-296.5 1933.29,-321.5 2026.29,-321.5 2026.29,-296.5 1933.29,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="1933.29" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Sends traces</text>
</g>
<!-- backend&#45;&gt;sentry -->
<g id="edge10" class="edge">
<title>backend&#45;&gt;sentry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M986.79,-406.33C1037.66,-382.61 1093.96,-355.74 1145,-330 1205.53,-299.47 1271.04,-264.56 1329,-233.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1330.25,-235.32 1335.58,-229.42 1327.74,-230.71 1330.25,-235.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1223.16,-296.5 1223.16,-321.5 1316.16,-321.5 1316.16,-296.5 1223.16,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="1223.16" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">Sends traces</text>
</g>
<!-- customer&#45;&gt;ui -->
<g id="edge1" class="edge">
<title>customer&#45;&gt;ui</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M302,-1083.61C302,-1039.12 302,-985.06 302,-939.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="304.63,-939.44 302,-931.94 299.38,-939.44 304.63,-939.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="302,-998.2 302,-1023.2 422,-1023.2 422,-998.2 302,-998.2"/>
<text xml:space="preserve" text-anchor="start" x="302" y="-1009.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">opens in browser</text>
</g>
</g>
</svg>
`;case`backend`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="876pt" height="627pt"
 viewBox="0.00 0.00 876.00 627.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 612.25)">
<g id="clust1" class="cluster">
<title>cluster_backend</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-589.2 838,-589.2 838,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">BACKEND</text>
</g>
<!-- core -->
<g id="node1" class="node">
<title>core</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="188.55" y="-441" font-family="Arial" font-size="20.00" fill="#eff6ff">core</text>
<text xml:space="preserve" text-anchor="start" x="179.25" y="-418" font-family="Arial" font-size="15.00" fill="#bfdbfe">src/core/</text>
</g>
<!-- users -->
<g id="node2" class="node">
<title>users</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-528 477.98,-528 477.98,-348 798.02,-348 798.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="613.55" y="-441" font-family="Arial" font-size="20.00" fill="#eff6ff">users</text>
<text xml:space="preserve" text-anchor="start" x="605.5" y="-418" font-family="Arial" font-size="15.00" fill="#bfdbfe">src/users/</text>
</g>
<!-- messages -->
<g id="node3" class="node">
<title>messages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="162.42" y="-141" font-family="Arial" font-size="20.00" fill="#eff6ff">messages</text>
<text xml:space="preserve" text-anchor="start" x="159.65" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">src/messages/</text>
</g>
<!-- receipts -->
<g id="node4" class="node">
<title>receipts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-228 477.98,-228 477.98,-48 798.02,-48 798.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="602.99" y="-141" font-family="Arial" font-size="20.00" fill="#eff6ff">receipts</text>
<text xml:space="preserve" text-anchor="start" x="597.57" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">src/receipts/</text>
</g>
<!-- core&#45;&gt;messages -->
<!-- users&#45;&gt;receipts -->
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};