const invoices = [
  {
    id: "RT3080",
    clientName: "Jensen Huang",
    paymentDue: "19 Aug 2021",
    status: "paid",
    total: 1800.90
  },
  {
    id: "XM9141",
    clientName: "Alex Grim",
    paymentDue: "20 Sep 2021",
    status: "pending",
    total: 556.00
  },
  {
    id: "RG0314",
    clientName: "John Morrison",
    paymentDue: "01 Oct 2021",
    status: "paid",
    total: 14002.33
  },
  {
    id: "RT2080",
    clientName: "Alysa Werner",
    paymentDue: "12 Oct 2021",
    status: "pending",
    total: 152.34
  },
  {
    id: "AA1449",
    clientName: "Mellisa Clarke",
    paymentDue: "29 Oct 2021",
    status: "pending",
    total: 4832.64
  },
  {
    id: "TY9141",
    clientName: "Thomas Wayne",
    paymentDue: "03 Nov 2021",
    status: "pending",
    total: 6539.12
  },
  {
    id: "FV2353",
    clientName: "Swan Marquez",
    paymentDue: "12 Nov 2021",
    status: "draft",
    total: 2399.94
  }
]

function Sidebar() {
  return (
    <div style={{
      position: "fixed",   /* sticks to the screen */
      left: "0",
      top: "0",
      bottom: "0",
      width: "80px",
      background: "#373B53",
      borderRadius: "0 20px 20px 0",
      display: "flex",
      flexDirection: "column",    /* stack items top to bottom */
      alignItems: "center",       /* center items horizontally */
      justifyContent: "space-between",  /* push items to top and bottom */
      zIndex: "100"
    }}>

{/* TOP — Logo */}
<div style={{
  width: "80px",
  height: "80px",
  borderRadius: "0 20px 20px 0",
  overflow: "hidden",
  flexShrink: 0
}}>
  <svg
    width="80"
    height="80"
    viewBox="0 0 103 103"
    fill="none"
  >
    {/* purple background */}
    <path
      d="M0 0H83C94.0457 0 103 8.9543 103 20V83C103 94.0457 94.0457 103 83 103H0V0Z"
      fill="#7C5DFA"
    />
    {/* lighter purple half circle */}
    <path
      d="M103 52H20C8.95431 52 0 60.9543 0 72V135C0 146.046 8.95431 155 20 155H103V52Z"
      fill="#9277FF"
    />
    {/* white flame shape */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M42.6942 33.2922L52 51.9999L61.3058 33.2922C67.6645 36.6407 72 43.314 72 50.9999C72 62.0456 63.0457 70.9999 52 70.9999C40.9543 70.9999 32 62.0456 32 50.9999C32 43.314 36.3355 36.6407 42.6942 33.2922Z"
      fill="white"
    />
  </svg>
</div>

      {/* Avatar */}
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "#7C5DFA",
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <span style={{
          color: "white",
          fontSize: "13px",
          fontWeight: "700"
        }}>
          ST
        </span>
      </div>

    </div>
  )
}

// status badge component to show the status of each invoice
function StatusBadge({ status }) {

  // Each status has its own colors
  const colors = {
    paid: {
      background: "rgba(51, 214, 159, 0.1)",
      dot: "#33D69F",
      text: "#33D69F"
    },
    pending: {
      background: "rgba(255, 143, 0, 0.1)",
      dot: "#FF8F00",
      text: "#FF8F00"
    },
    draft: {
      background: "rgba(55, 59, 83, 0.1)",
      dot: "#373B53",
      text: "#373B53"
    }
  }

  // color based on the status
  const color = colors[status]

  return (
    <div style={{
      background: color.background,
      borderRadius: "6px",
      padding: "8px 16px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      width: "104px",
      justifyContent: "center"
    }}>

      {/* The dot */}
      <div style={{
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        background: color.dot
      }} />

      {/* The text */}
      <span style={{
        color: color.text,
        fontSize: "12px",
        fontWeight: "700",
        textTransform: "capitalize"
      }}>
        {status}
      </span>

    </div>
  )
}

// Main App component
function App() {
  return (
  <div>
      <Sidebar />

    <div style={{
      maxWidth: "780px",
      margin: "0 auto",
      padding: "56px 24px"
    }}>
      <h1 style={{
        fontSize: "32px",
        fontWeight: "800",
        marginBottom: "8px"
      }}>
        Invoices
      </h1>

      <p style={{
        color: "#888EB0",
        fontSize: "13px",
        marginBottom: "40px"
      }}>
        There are {invoices.length} total invoices
      </p>

      {invoices.map((invoice) => (
        <div key={invoice.id} style={{
          background: "white",
          borderRadius: "8px",
          padding: "24px 28px",
          marginBottom: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          cursor: "pointer"
        }}>
          <p style={{ fontWeight: "700" }}>
            <span style={{ color: "#7E88C3" }}>#</span>
            {invoice.id}
          </p>
          <p style={{ color: "#888EB0", fontSize: "13px" }}>
            Due {invoice.paymentDue}
          </p>
          <p style={{ color: "#858BB2", fontSize: "13px" }}>
            {invoice.clientName}
          </p>
          <p style={{ fontWeight: "700", fontSize: "16px" }}>
            £ {invoice.total.toFixed(2)}
          </p>
          <StatusBadge status={invoice.status} />
        </div>
      ))}

    </div>
  </div>
  )
}


export default App