function authenticate(account, enteredPin) {
    if (account.isLocked) {
        return false;
    }

    if (account.pin === enteredPin) {
        account.failedAttempts = 0;
        return true;
    } else {
        account.failedAttempts = account.failedAttempts + 1;

        if (account.failedAttempts === 3) {
            account.isLocked = true;
        }
        return false;
    }
}

function checkBalance(account) {
    return account.balance;
}

function deposit(account, amount) {
    if (amount <= 0 || typeof amount !== "number") {
        return "Transaction failed";
    }

    account.balance = account.balance + amount;
    account.transactions.push({
        type: "DEPOSIT",
        amount: amount
    });

    return account.balance;
}

function getTodayWithdrawTotal(account) {
    let sum = 0;

    for (let i = 0; i < account.transactions.length; i++) {
        if (account.transactions[i].type === "WITHDRAW") {
            sum = sum + account.transactions[i].amount;
        }
    }
    return sum;
}

function withdraw(account, amount) {
    if (amount <= 0 || typeof amount !== "number") {
        return "Transaction failed";
    }

    if (amount > account.balance) {
        return "Transaction failed";
    }

    let usedToday = getTodayWithdrawTotal(account);

    if (usedToday + amount > account.dailyLimit) {
        return "Transaction failed";
    }

    account.balance = account.balance - amount;
    account.transactions.push({
        type: "WITHDRAW",
        amount: amount
    });

    return account.balance;
}

function printTransactions(account) {
    for (let i = 0; i < account.transactions.length; i++) {
        let t = account.transactions[i];

        if (t.type === "DEPOSIT") {
            console.log((i + 1) + ". DEPOSIT: +" + t.amount);
        } else {
            console.log((i + 1) + ". WITHDRAW: -" + t.amount);
        }
    }
}

function printLastTransactions(account, count) {
    let start = account.transactions.length - count;

    if (start < 0) {
        start = 0;
    }

    for (let i = start; i < account.transactions.length; i++) {
        let t = account.transactions[i];

        if (t.type === "DEPOSIT") {
            console.log((i + 1) + ". DEPOSIT: +" + t.amount);
        } else {
            console.log((i + 1) + ". WITHDRAW: -" + t.amount);
        }
    }
}

function atmMenu(account, pin) {
    let ok = authenticate(account, pin);

    if (!ok) {
        console.log("Wrong PIN or account locked");
        return;
    }

    console.log("Welcome " + account.owner);
    console.log("Your balance is: " + checkBalance(account));

    deposit(account, 200);
    withdraw(account, 100);

    console.log("Your balance is: " + checkBalance(account));
    printTransactions(account);
}
