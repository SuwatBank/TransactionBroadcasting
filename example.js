import { TransactionClient } from "./transactionClient.js";

// Example how to import class that we create in transactionClient.js
async function example() {
  const client = new TransactionClient();

  // 1. Construct a payload
  const payload = {
    symbol: "ETH",
    price: 4500,
    timestamp: Math.floor(Date.now() / 1000),
  };

  try {
    // 2. Broadcast the transaction by import method from client
    const txHash = await client.broadcastTransaction(payload);

    // 3. Monitor the transaction until finalized by import method from client
    const finalStatus = await client.monitorTransaction(txHash, 3000, 30000);

    console.log(` Final transaction status: ${finalStatus}`);
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
}

example();
