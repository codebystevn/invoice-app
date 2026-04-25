import { useState } from "react"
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

function Header({ count, onNewInvoice }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "40px"
    }}>

      {/* LEFT — Title */}
      <div>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "800",
          color: "#0C0E16",
          marginBottom: "4px"
        }}>
          Invoices
        </h1>
        <p style={{
          fontSize: "13px",
          color: "#888EB0",
          fontWeight: "500"
        }}>
          There are {count} total invoices
        </p>
      </div>

      {/* RIGHT — Filter + New Invoice */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "16px"
      }}>

        {/* Filter button */}
        <button style={{
          background: "none",
          border: "none",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          fontWeight: "700",
          color: "#0C0E16",
          cursor: "pointer"
        }}>
          Filter by Status
          <span style={{
            display: "inline-block",
            width: "10px",
            height: "6px",
            borderLeft: "2px solid #7C5DFA",
            borderBottom: "2px solid #7C5DFA",
            transform: "rotate(-45deg)",
            marginTop: "-4px"
          }} />
        </button>

        {/* New Invoice button */}
       <button
          onClick={onNewInvoice}
          style={{
            background: "#7C5DFA",
            border: "none",
            borderRadius: "24px",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: "700",
            color: "white",
            cursor: "pointer"
          }}>
          <span style={{
            width: "32px",
            height: "32px",
            background: "white",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <span style={{
              color: "#7C5DFA",
              fontSize: "20px",
              lineHeight: "1",
              marginTop: "-2px"
            }}>
              +
            </span>
          </span>
          New Invoice
        </button>

      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      marginBottom: "20px"
    }}>
      <label style={{
        fontSize: "12px",
        fontWeight: "500",
        color: "#7E88C3"
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle = {
  background: "white",
  border: "1px solid #DFE3FA",
  borderRadius: "4px",
  padding: "14px 16px",
  fontSize: "13px",
  fontWeight: "700",
  color: "#0C0E16",
  outline: "none",
  width: "100%",
  fontFamily: "League Spartan, sans-serif"
}
function FormPanel({ onClose, onSave }) {

  // stores everything the user types
  const [formData, setFormData] = useState({
    senderStreet: "",
    senderCity: "",
    senderPostCode: "",
    senderCountry: "",
    clientName: "",
    clientEmail: "",
    clientStreet: "",
    clientCity: "",
    clientPostCode: "",
    clientCountry: "",
    invoiceDate: "",
    paymentTerms: "30",
    description: "",
    items: [
      { name: "", quantity: 1, price: 0 }
    ]
  })

  // updates any field when user types
  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // generates a random invoice ID 
const generateId = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const numbers = "0123456789"
  let id = ""
  for (let i = 0; i < 2; i++) {
    id += letters[Math.floor(Math.random() * letters.length)]
  }
  for (let i = 0; i < 4; i++) {
    id += numbers[Math.floor(Math.random() * numbers.length)]
  }
  return id
}

// calculates total from all items
const calculateTotal = () => {
  return formData.items.reduce((sum, item) => {
    return sum + (item.quantity * item.price)
  }, 0)
}

// calculates payment due date
const calculatePaymentDue = () => {
  const date = new Date(formData.invoiceDate)
  date.setDate(date.getDate() + parseInt(formData.paymentTerms))
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  })
}

// called when Save & Send is clicked
const handleSave = () => {
  const newInvoice = {
    id: generateId(),
    clientName: formData.clientName,
    clientEmail: formData.clientEmail,
    clientStreet: formData.clientStreet,
    clientCity: formData.clientCity,
    clientPostCode: formData.clientPostCode,
    clientCountry: formData.clientCountry,
    senderStreet: formData.senderStreet,
    senderCity: formData.senderCity,
    senderPostCode: formData.senderPostCode,
    senderCountry: formData.senderCountry,
    invoiceDate: formData.invoiceDate,
    paymentDue: calculatePaymentDue(),
    paymentTerms: formData.paymentTerms,
    description: formData.description,
    items: formData.items,
    total: calculateTotal(),
    status: "pending"
  }

  onSave(newInvoice)
}

  return (
    <>
      {/* dark overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          right: "0",
          bottom: "0",
          background: "rgba(0,0,0,0.5)",
          zIndex: "150"
        }}
      />

      {/* form panel */}
      <div style={{
        position: "fixed",
        top: "0",
        left: "80px",
        bottom: "0",
        width: "616px",
        background: "white",
        zIndex: "160",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column"
      }}>

        {/* scrollable content */}
        <div style={{ padding: "56px 40px", flex: 1 }}>

          <h2 style={{
            fontSize: "24px",
            fontWeight: "700",
            marginBottom: "48px",
            color: "#0C0E16"
          }}>
            New Invoice
          </h2>

          {/* BILL FROM */}
          <p style={{
            color: "#7C5DFA",
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "24px"
          }}>
            Bill From
          </p>

          <Field label="Street Address">
            <input
              style={inputStyle}
              value={formData.senderStreet}
              onChange={e => handleChange("senderStreet", e.target.value)}
              placeholder="19 Union Terrace"
            />
          </Field>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "16px"
          }}>
            <Field label="City">
              <input
                style={inputStyle}
                value={formData.senderCity}
                onChange={e => handleChange("senderCity", e.target.value)}
                placeholder="London"
              />
            </Field>
            <Field label="Post Code">
              <input
                style={inputStyle}
                value={formData.senderPostCode}
                onChange={e => handleChange("senderPostCode", e.target.value)}
                placeholder="E1 3EZ"
              />
            </Field>
            <Field label="Country">
              <input
                style={inputStyle}
                value={formData.senderCountry}
                onChange={e => handleChange("senderCountry", e.target.value)}
                placeholder="United Kingdom"
              />
            </Field>
          </div>

          {/* BILL TO */}
          <p style={{
            color: "#7C5DFA",
            fontSize: "12px",
            fontWeight: "700",
            margin: "32px 0 24px"
          }}>
            Bill To
          </p>

          <Field label="Client's Name">
            <input
              style={inputStyle}
              value={formData.clientName}
              onChange={e => handleChange("clientName", e.target.value)}
              placeholder="Alex Grim"
            />
          </Field>

          <Field label="Client's Email">
            <input
              style={inputStyle}
              type="email"
              value={formData.clientEmail}
              onChange={e => handleChange("clientEmail", e.target.value)}
              placeholder="alexgrim@mail.com"
            />
          </Field>

          <Field label="Street Address">
            <input
              style={inputStyle}
              value={formData.clientStreet}
              onChange={e => handleChange("clientStreet", e.target.value)}
              placeholder="84 Church Way"
            />
          </Field>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "16px"
          }}>
            <Field label="City">
              <input
                style={inputStyle}
                value={formData.clientCity}
                onChange={e => handleChange("clientCity", e.target.value)}
                placeholder="Bradford"
              />
            </Field>
            <Field label="Post Code">
              <input
                style={inputStyle}
                value={formData.clientPostCode}
                onChange={e => handleChange("clientPostCode", e.target.value)}
                placeholder="BD1 9PB"
              />
            </Field>
            <Field label="Country">
              <input
                style={inputStyle}
                value={formData.clientCountry}
                onChange={e => handleChange("clientCountry", e.target.value)}
                placeholder="United Kingdom"
              />
            </Field>
          </div>

          {/* DATE AND TERMS */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            marginTop: "16px"
          }}>
            <Field label="Invoice Date">
              <input
                style={inputStyle}
                type="date"
                value={formData.invoiceDate}
                onChange={e => handleChange("invoiceDate", e.target.value)}
              />
            </Field>
            <Field label="Payment Terms">
              <select
                style={inputStyle}
                value={formData.paymentTerms}
                onChange={e => handleChange("paymentTerms", e.target.value)}
              >
                <option value="1">Net 1 Day</option>
                <option value="7">Net 7 Days</option>
                <option value="14">Net 14 Days</option>
                <option value="30">Net 30 Days</option>
              </select>
            </Field>
          </div>

          <Field label="Project Description">
            <input
              style={inputStyle}
              value={formData.description}
              onChange={e => handleChange("description", e.target.value)}
              placeholder="Graphic Design Service"
            />
          </Field>

          {/* ITEM LIST */}
          <p style={{
            fontSize: "16px",
            fontWeight: "700",
            color: "#777F98",
            margin: "40px 0 24px"
          }}>
            Item List
          </p>

          {/* Item headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 60px 100px 80px",
            gap: "16px",
            marginBottom: "8px"
          }}>
            <span style={{ fontSize: "12px", color: "#7E88C3" }}>Item Name</span>
            <span style={{ fontSize: "12px", color: "#7E88C3" }}>Qty.</span>
            <span style={{ fontSize: "12px", color: "#7E88C3" }}>Price</span>
            <span style={{ fontSize: "12px", color: "#7E88C3" }}>Total</span>
          </div>

          {/* Item rows */}
          {formData.items.map((item, index) => (
            <div key={index} style={{
              display: "grid",
              gridTemplateColumns: "1fr 60px 100px 80px",
              gap: "16px",
              marginBottom: "16px",
              alignItems: "center"
            }}>
              <input
                style={inputStyle}
                value={item.name}
                onChange={e => {
                  const newItems = [...formData.items]
                  newItems[index].name = e.target.value
                  setFormData(prev => ({ ...prev, items: newItems }))
                }}
                placeholder="Banner Design"
              />
              <input
                style={inputStyle}
                type="number"
                value={item.quantity}
                onChange={e => {
                  const newItems = [...formData.items]
                  newItems[index].quantity = e.target.value
                  setFormData(prev => ({ ...prev, items: newItems }))
                }}
              />
              <input
                style={inputStyle}
                type="number"
                value={item.price}
                onChange={e => {
                  const newItems = [...formData.items]
                  newItems[index].price = e.target.value
                  setFormData(prev => ({ ...prev, items: newItems }))
                }}
              />
              <span style={{
                fontWeight: "700",
                color: "#888EB0",
                fontSize: "13px"
              }}>
                £ {(item.quantity * item.price).toFixed(2)}
              </span>
            </div>
          ))}

          {/* Add Item button */}
          <button
            onClick={() => setFormData(prev => ({
              ...prev,
              items: [...prev.items, { name: "", quantity: 1, price: 0 }]
            }))}
            style={{
              width: "100%",
              background: "#F9FAFE",
              border: "none",
              borderRadius: "24px",
              padding: "16px",
              fontSize: "13px",
              fontWeight: "700",
              color: "#7E88C3",
              cursor: "pointer",
              marginTop: "8px"
            }}
          >
            + Add New Item
          </button>

        </div>

        {/* BOTTOM BUTTONS — fixed at bottom */}
        <div style={{
          padding: "20px 40px",
          borderTop: "1px solid #DFE3FA",
          display: "flex",
          justifyContent: "space-between",
          background: "white"
        }}>

          {/* Discard */}
          <button
            onClick={onClose}
            style={{
              background: "#F9FAFE",
              border: "none",
              borderRadius: "24px",
              padding: "14px 24px",
              fontSize: "13px",
              fontWeight: "700",
              color: "#7E88C3",
              cursor: "pointer"
            }}
          >
            Discard
          </button>

          <div style={{ display: "flex", gap: "8px" }}>

            {/* Save as Draft */}
            <button onClick={() => {
            const newInvoice = {
              id: generateId(),
              clientName: formData.clientName,clientEmail: formData.clientEmail,
              clientStreet: formData.clientStreet,clientCity: formData.clientCity,
              clientPostCode: formData.clientPostCode,clientCountry: formData.clientCountry,
              senderStreet: formData.senderStreet,senderCity: formData.senderCity,
              senderPostCode: formData.senderPostCode,senderCountry: formData.senderCountry,
              invoiceDate: formData.invoiceDate,paymentDue: calculatePaymentDue(),
              paymentTerms: formData.paymentTerms,description: formData.description,
              items: formData.items,total: calculateTotal(),
              status: "draft"   // only difference from Save & Send
              }
              onSave(newInvoice)}}
              style={{
              background: "#373B53",
              border: "none",
              borderRadius: "24px",
              padding: "14px 24px",
              fontSize: "13px",
              fontWeight: "700",
              color: "#888EB0",
              cursor: "pointer"
            }}>
              Save as Draft
            </button>

            {/* Save and Send */}
            <button onClick={handleSave}
            style={{
              background: "#7C5DFA",
              border: "none",
              borderRadius: "24px",
              padding: "14px 24px",
              fontSize: "13px",
              fontWeight: "700",
              color: "white",
              cursor: "pointer"
            }}>
              Save & Send
            </button>

          </div>
        </div>

      </div>
    </>
  )
}

function EmptyState() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: "80px",
      textAlign: "center"
    }}>

      {/* illustration */}
      <img
        src="https://raw.githubusercontent.com/designcourse/invoice-app/main/src/assets/illustration-empty.svg"
        alt="no invoices"
        style={{ width: "200px", marginBottom: "40px" }}
      />

      <h2 style={{
        fontSize: "20px",
        fontWeight: "700",
        color: "#0C0E16",
        marginBottom: "16px"
      }}>
        There is nothing here
      </h2>

      <p style={{
        fontSize: "13px",
        color: "#888EB0",
        lineHeight: "1.8",
        maxWidth: "220px"
      }}>
        Create an invoice by clicking the
        New Invoice button and get started
      </p>

    </div>
  )
}

function InvoiceDetail({ invoice, onBack, onDelete, onMarkPaid }) {
  return (
    <div style={{ padding: "56px 48px", maxWidth: "780px" }}>

      {/* GO BACK */}
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: "13px",
          fontWeight: "700",
          color: "#0C0E16",
          cursor: "pointer",
          marginBottom: "32px"
        }}
      >
        <span style={{
          display: "inline-block",
          width: "8px",
          height: "8px",
          borderLeft: "2px solid #7C5DFA",
          borderBottom: "2px solid #7C5DFA",
          transform: "rotate(45deg)"
        }} />
        Go back
      </button>

      {/* STATUS BAR */}
      <div style={{
        background: "white",
        borderRadius: "8px",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}>
          <span style={{
            fontSize: "13px",
            color: "#888EB0"
          }}>
            Status
          </span>
          <StatusBadge status={invoice.status} />
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button style={{
            background: "#F9FAFE",
            border: "none",
            borderRadius: "24px",
            padding: "14px 24px",
            fontSize: "13px",
            fontWeight: "700",
            color: "#7E88C3",
            cursor: "pointer"
          }}>
            Edit
          </button>
          <button
            onClick={() => onDelete(invoice.id)}
            style={{
              background: "#EC5757",
              border: "none",
              borderRadius: "24px",
              padding: "14px 24px",
              fontSize: "13px",
              fontWeight: "700",
              color: "white",
              cursor: "pointer"
            }}
          >
            Delete
          </button>
          {invoice.status === "pending" && (
            <button
              onClick={() => onMarkPaid(invoice.id)}
              style={{
                background: "#7C5DFA",
                border: "none",
                borderRadius: "24px",
                padding: "14px 24px",
                fontSize: "13px",
                fontWeight: "700",
                color: "white",
                cursor: "pointer"
              }}
            >
              Mark as Paid
            </button>
          )}
        </div>
      </div>

      {/* INVOICE DETAILS */}
      <div style={{
        background: "white",
        borderRadius: "8px",
        padding: "48px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
      }}>

        {/* TOP ROW — ID and sender address */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "48px"
        }}>
          <div>
            <p style={{ fontWeight: "700", fontSize: "16px", marginBottom: "4px" }}>
              <span style={{ color: "#7E88C3" }}>#</span>
              {invoice.id}
            </p>
            <p style={{ color: "#7E88C3", fontSize: "13px" }}>
              {invoice.description}
            </p>
          </div>
          <div style={{
            textAlign: "right",
            color: "#7E88C3",
            fontSize: "13px",
            lineHeight: "2"
          }}>
            <p>{invoice.senderStreet}</p>
            <p>{invoice.senderCity}</p>
            <p>{invoice.senderPostCode}</p>
            <p>{invoice.senderCountry}</p>
          </div>
        </div>

        {/* MIDDLE ROW — dates and client */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "24px",
          marginBottom: "48px"
        }}>
          <div>
            <p style={{
              color: "#7E88C3",
              fontSize: "13px",
              marginBottom: "8px"
            }}>
              Invoice Date
            </p>
            <p style={{ fontWeight: "700", fontSize: "14px" }}>
              {invoice.invoiceDate}
            </p>
            <p style={{
              color: "#7E88C3",
              fontSize: "13px",
              margin: "24px 0 8px"
            }}>
              Payment Due
            </p>
            <p style={{ fontWeight: "700", fontSize: "14px" }}>
              {invoice.paymentDue}
            </p>
          </div>

          <div>
            <p style={{
              color: "#7E88C3",
              fontSize: "13px",
              marginBottom: "8px"
            }}>
              Bill To
            </p>
            <p style={{
              fontWeight: "700",
              fontSize: "14px",
              marginBottom: "8px"
            }}>
              {invoice.clientName}
            </p>
            <p style={{
              color: "#7E88C3",
              fontSize: "13px",
              lineHeight: "2"
            }}>
              {invoice.clientStreet}<br />
              {invoice.clientCity}<br />
              {invoice.clientPostCode}<br />
              {invoice.clientCountry}
            </p>
          </div>

          <div>
            <p style={{
              color: "#7E88C3",
              fontSize: "13px",
              marginBottom: "8px"
            }}>
              Sent To
            </p>
            <p style={{ fontWeight: "700", fontSize: "14px" }}>
              {invoice.clientEmail}
            </p>
          </div>
        </div>

        {/* ITEMS TABLE */}
        <div style={{
          background: "#F9FAFE",
          borderRadius: "8px 8px 0 0",
          padding: "32px"
        }}>

          {/* table headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 80px 120px 120px",
            gap: "16px",
            marginBottom: "24px"
          }}>
            <span style={{ color: "#7E88C3", fontSize: "13px" }}>Item Name</span>
            <span style={{ color: "#7E88C3", fontSize: "13px", textAlign: "center" }}>QTY.</span>
            <span style={{ color: "#7E88C3", fontSize: "13px", textAlign: "right" }}>Price</span>
            <span style={{ color: "#7E88C3", fontSize: "13px", textAlign: "right" }}>Total</span>
          </div>

          {/* table rows */}
          {invoice.items.map((item, index) => (
            <div key={index} style={{
              display: "grid",
              gridTemplateColumns: "1fr 80px 120px 120px",
              gap: "16px",
              marginBottom: "16px"
            }}>
              <span style={{ fontWeight: "700", fontSize: "13px" }}>
                {item.name}
              </span>
              <span style={{
                color: "#7E88C3",
                fontWeight: "700",
                fontSize: "13px",
                textAlign: "center"
              }}>
                {item.quantity}
              </span>
              <span style={{
                color: "#7E88C3",
                fontWeight: "700",
                fontSize: "13px",
                textAlign: "right"
              }}>
                £ {parseFloat(item.price).toFixed(2)}
              </span>
              <span style={{
                fontWeight: "700",
                fontSize: "13px",
                textAlign: "right"
              }}>
                £ {(item.quantity * item.price).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* AMOUNT DUE */}
        <div style={{
          background: "#373B53",
          borderRadius: "0 0 8px 8px",
          padding: "24px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{ color: "white", fontSize: "13px" }}>
            Amount Due
          </span>
          <span style={{
            color: "white",
            fontSize: "24px",
            fontWeight: "700"
          }}>
            £ {invoice.total.toFixed(2)}
          </span>
        </div>

      </div>
    </div>
  )
}

// Main App component
function App() {
  
  // this controls whether the form is visible or not
  const [showForm, setShowForm] = useState(false)

  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [invoiceList, setInvoiceList] = useState(invoices)

  // creates a new invoice and adds it to the list
const handleSaveInvoice = (newInvoice) => {
  setInvoiceList(prev => [...prev, newInvoice])
  setShowForm(false)
}

  // mark invoice as paid
  const handleMarkPaid = (id) => {
    setInvoiceList(prev =>
      prev.map(inv =>
        inv.id === id ? { ...inv, status: "paid" } : inv
      )
    )
    setSelectedInvoice(prev => ({ ...prev, status: "paid" }))
  }

  // delete invoice
  const handleDelete = (id) => {
    setInvoiceList(prev => prev.filter(inv => inv.id !== id))
    setSelectedInvoice(null)
  }

  return (
    <div>
      <Sidebar />
      
      <div style={{ marginLeft: "80px" }}>
        {/* show DETAIL page or LIST page */}
        {selectedInvoice ? (
          <InvoiceDetail
            invoice={selectedInvoice}
            onBack={() => setSelectedInvoice(null)}
            onDelete={handleDelete}
            onMarkPaid={handleMarkPaid}
          />
        ) : (
          <div style={{
            maxWidth: "860px",
            margin: "0 auto",
            padding: "56px 24px"
          }}>
            {/* Invoice Header */}
            <Header count={invoiceList.length} onNewInvoice={() => setShowForm(true)} />
            
            {/* show empty state OR invoice list */}
            {invoiceList.length === 0 ? (
              <EmptyState />
            ) : (
              invoiceList.map((invoice) => (
                <div
                  key={invoice.id}
                  onClick={() => setSelectedInvoice(invoice)}
                  style={{
                    background: "white",
                    borderRadius: "8px",
                    padding: "24px 28px",
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    cursor: "pointer"
                  }}
                >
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
              ))
            )}

            {/* Show the form if showForm is true */}
            {showForm && <FormPanel onClose={() => setShowForm(false)}
            onSave={handleSaveInvoice} />}
          </div>
        )}
      </div>
    </div>
  )
}


export default App