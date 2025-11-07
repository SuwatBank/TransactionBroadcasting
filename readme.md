# 1. Install dependencies

```
npm install node-fetch
```

# 2. Import and use the class that we create

```
import { TransactionClient } from "./transactionClient.js";
```

# 3. Broadcast a transaction by import method broadcastTransaction inside the class

```
const txHash = await client.broadcastTransaction({
  symbol: "BTC",
  price: 100000,
  timestamp: Math.floor(Date.now() / 1000),
});
```

# 4. Monitor the transaction by import inside the class

```
const status = await client.monitorTransaction(txHash);
```

# 5. Response status

## 5.1 Confirmed

```
Transaction is completed, report status and end process.
```

## 5.2 Fail

```
Transaction id failed, log the error.
```

## 5.3 DNE (Do not exist)

```
Transaction not found, log the status.
```

## 5.4 Timeout

```
No response within time limit time, report status.
```
