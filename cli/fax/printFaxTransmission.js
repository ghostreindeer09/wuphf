function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function printFaxTransmission(message) {
  const lines = [
    'Dialing fax modem...',
    '*screeching modem noises*',
    'Connection established.',
    'Negotiating handshake...',
    'Feeding thermal paper...',
    'Transmitting page 1 of 1...',
  ];

  for (const line of lines) {
    console.log(line);
    await sleep(420);
  }

  console.log('\n' + '-'.repeat(40));
  console.log(message);
  console.log('-'.repeat(40) + '\n');

  console.log('TRANSMISSION OK ✓\n');
}

module.exports = { printFaxTransmission };
