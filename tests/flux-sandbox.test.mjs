import test from 'node:test';
import assert from 'node:assert/strict';

// flux-sandbox.js is a CJS script served to the browser; its
// module.exports = { FluxVM, FluxAssembler } guard also makes it
// importable under Node, which these regression tests rely on.
import { FluxVM, FluxAssembler } from '../flux-sandbox.js';

test('FluxVM starts halted with 16 general-purpose registers', () => {
  const vm = new FluxVM();
  assert.equal(vm.state, 'halted');
  assert.equal(vm.gp.length, 16);
});

test('HALT byte stops the machine after one cycle', () => {
  const vm = new FluxVM();
  vm.load(new Uint8Array([0x00])); // opcode 0x00 = HALT
  const endState = vm.run();
  assert.equal(endState, 'halted');
  assert.equal(vm.cyclesUsed, 1);
});

test('run respects the cycle budget', () => {
  const vm = new FluxVM();
  // 0x01 = NOP; fill with NOPs and never HALT
  vm.load(new Uint8Array(64).fill(0x01));
  vm.run(10);
  assert.equal(vm.cyclesUsed, 10);
});

test('FluxAssembler is exported', () => {
  assert.equal(typeof FluxAssembler, 'function');
});
