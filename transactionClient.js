import fetch from "node-fetch";

// Create class for other application
export class TransactionClient {
  constructor(baseURL = "https://mock-node-wgqbnxruha-as.a.run.app") {
    this.baseURL = baseURL;
  }

  // Create method for broadcast Transaction
  async broadcastTransaction(payload) {
    try {
      const response = await fetch(`${this.baseURL}/broadcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          `Broadcast failed: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      if (!data.tx_hash) {
        throw new Error("Invalid response: missing tx_hash");
      }

      console.log(
        `Transaction broadcasted successfully! TX Hash: ${data.tx_hash}`
      );
      return data.tx_hash;
    } catch (error) {
      console.error("Error broadcasting transaction:", error.message);
      throw error;
    }
  }

  /* Create method for checks the transaction status by its hash.*/
  async checkTransactionStatus(txHash) {
    try {
      const response = await fetch(`${this.baseURL}/check/${txHash}`);

      if (!response.ok) {
        throw new Error(
          `Status check failed: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      if (!data.tx_status) {
        throw new Error("Invalid response: missing tx_status");
      }

      return data.tx_status;
    } catch (error) {
      console.error("Error checking transaction status:", error.message);
      throw error;
    }
  }

  /* Method for monitor the transaction status */
  async monitorTransaction(txHash, interval = 5000, timeout = 60000) {
    const startTime = Date.now();

    console.log(`Monitoring transaction: ${txHash}`);

    // Run if has txHash exist.
    while (txHash) {
      const status = await this.checkTransactionStatus(txHash);
      console.log(`Current transaction status: ${status}`);

      switch (status) {
        case "CONFIRMED":
          console.log("Transaction confirmed!");
          return status;

        case "FAILED":
          console.log("Transaction failed to process.");
          return status;

        case "DNE":
          console.log("Transaction does not exist (DNE). Stopping monitor.");
          return status;

        case "PENDING":
          if (Date.now() - startTime > timeout) {
            console.log("Monitoring timeout reached. Stopping monitor.");
            return "TIMEOUT";
          }
          await new Promise((resolve) => setTimeout(resolve, interval));
          break;

        // In case status is other than CONFIRM, FAILED, DNE, PENDING
        default:
          console.log(`Unknown status received: ${status}`);
          return status;
      }
    }
  }
}
