const {test} = require('node:test');
const assert = require('node:assert/strict');
const {TaskStore} = require('../src/task-store.cjs');
const admin = {id:'admin',role:'admin'};
const member = {id:'m1',role:'member'};
const other = {id:'m2',role:'member'};
test('admin creates and lists tasks; members see only their own',()=>{
  const store = new TaskStore();
  const task = store.create(admin,{title:' Review PR ',assigneeId:member.id});
  store.create(admin,{title:'Write docs',assigneeId:other.id});
  assert.equal(task.title,'Review PR');
  assert.equal(task.status,'todo');
  assert.equal(store.list(admin).length,2);
  assert.deepEqual(store.list(member),[task]);
});
test('authorization limits task creation and status updates',()=>{
  const store = new TaskStore();
  assert.throws(()=>store.create(member,{title:'Test',assigneeId:member.id}),/Forbidden/);
  const task = store.create(admin,{title:'Test',assigneeId:member.id});
  assert.throws(()=>store.updateStatus(other,task.id,'done'),/unavailable/);
  assert.equal(store.updateStatus(member,task.id,'in-progress').status,'in-progress');
  assert.equal(store.updateStatus(admin,task.id,'done').status,'done');
  assert.throws(()=>store.list(null),/Unauthorized/);
});
test('input validation and defensive copies',()=>{
  const store = new TaskStore();
  assert.throws(()=>store.create(admin,{title:' ',assigneeId:member.id}),/Title/);
  assert.throws(()=>store.create(admin,{title:'Test',assigneeId:''}),/Assignee/);
  const task = store.create(admin,{title:'Test',assigneeId:member.id});
  assert.throws(()=>store.updateStatus(member,task.id,'unknown'),/Invalid status/);
  task.status='done';
  assert.equal(store.list(member)[0].status,'todo');
});
