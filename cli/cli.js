#!/usr/bin/env node
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const { Command } = require('commander');
const { rewriteAsCharacter, ROSTER } = require('./personality');
const { sendTelegram } = require('./telegram');
const { buildFaxHTML } = require('./fax/buildFaxHTML');
const { printFaxTransmission } = require('./fax/printFaxTransmission');

const API_BASE = process.env.WUPHF_API_BASE || 'https://wuphf-zu6i.onrender.com';

const BACKEND_CHANNELS = ['email', 'sms'];

const program = new Command();

program
  .name('wuphf')
  .description('WUPHF it from the terminal, in character.')
  .version('1.0.0');

program
  .command('send')
  .description('Rewrite a message in a character\'s voice, then send it')
  .argument('<message>', 'the message to send')
  .option('-a, --as <character>', 'character voice to use (see "wuphf characters")')
  .option('-c, --channel <channels...>', 'channels to send to (email, sms, telegram)', ['email'])
  .option('-t, --to <chatId>', 'Telegram chat ID (required if telegram is in --channel)')
  .option('--dry-run', 'show the rewritten message without actually sending it')
  .action(async (message, options) => {
    let finalMessage = message;

    if (options.as) {
      try {
        console.log(`\nRewriting as ${ROSTER[options.as]?.label || options.as}...\n`);
        finalMessage = await rewriteAsCharacter(message, options.as);
      } catch (err) {
        console.error(`✗ ${err.message}`);
        process.exit(1);
      }
    }

    console.log(`"${finalMessage}"\n`);

    if (options.dryRun) {
      console.log('(dry run — nothing was sent)');
      return;
    }

    const wantsTelegram = options.channel.includes('telegram');
    const backendChannels = options.channel.filter((c) => BACKEND_CHANNELS.includes(c));
    const unknown = options.channel.filter(
      (c) => c !== 'telegram' && !BACKEND_CHANNELS.includes(c)
    );

    if (unknown.length > 0) {
      console.error(`✗ Unknown channel(s): ${unknown.join(', ')}`);
      process.exit(1);
    }

    if (wantsTelegram) {
      try {
        const result = await sendTelegram(finalMessage, options.to);
        console.log(`✓ TELEGRAM: ${result.info}`);
      } catch (err) {
        console.error(`✗ TELEGRAM: ${err.message}`);
      }
    }

    if (backendChannels.length > 0) {
      try {
        const res = await fetch(`${API_BASE}/api/wuphf`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: finalMessage, channels: backendChannels }),
        });
        const data = await res.json();

        if (!res.ok) {
          console.error(`✗ Send failed: ${data.error || 'unknown error'}`);
          process.exit(1);
        }

        data.results.forEach((r) => {
          const icon = r.status === 'success' ? '✓' : '✗';
          console.log(`${icon} ${r.channel.toUpperCase()}: ${r.info || r.error}`);
        });
      } catch (err) {
        console.error(`✗ Network error: ${err.message}`);
        process.exit(1);
      }
    }
  });

program
  .command('fax')
  .description('Generate a fake fax — pure theater, nothing is actually transmitted')
  .argument('<message>', 'the message to fax')
  .option('-a, --as <character>', 'character voice to use (see "wuphf characters")')
  .option('--from <name>', 'sender name shown on the fax header', 'WUPHF Industries')
  .option('--to <name>', 'recipient name shown on the fax header', 'Recipient')
  .option('-o, --open', 'open the generated fax in your default browser')
  .action(async (message, options) => {
    let finalMessage = message;
    let characterLabel = null;

    if (options.as) {
      try {
        console.log(`\nRewriting as ${ROSTER[options.as]?.label || options.as}...\n`);
        finalMessage = await rewriteAsCharacter(message, options.as);
        characterLabel = ROSTER[options.as]?.label || options.as;
      } catch (err) {
        console.error(`✗ ${err.message}`);
        process.exit(1);
      }
    }

    await printFaxTransmission(finalMessage);

    const html = buildFaxHTML({
      message: finalMessage,
      fromName: options.from,
      toName: options.to,
      characterLabel,
    });

    const outPath = path.join(process.cwd(), `wuphf-fax-${Date.now()}.html`);
    fs.writeFileSync(outPath, html);
    console.log(`Saved fax to ${outPath}`);

    if (options.open) {
      const { exec } = require('child_process');
      const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
      exec(`${opener} "${outPath}"`);
    }
  });

program
  .command('characters')
  .description('List available character voices')
  .action(() => {
    console.log('\nAvailable characters:\n');
    Object.entries(ROSTER).forEach(([key, { label }]) => {
      console.log(`  ${key.padEnd(10)} ${label}`);
    });
    console.log('');
  });

program.parse();
