'use strict';
const {randomUUID} = require('node:crypto');
const statuses = new Set(['todo', 'in-progress', 'done']);
function requireActor(actor) {
  if (!actor || typeof actor.id !== 'string' || !actor.id || !['admin','member'].includes(actor.role)) throw new Error('Unauthorized');
}
function titleOf(value) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > 120) throw new Error('Title must be 1–120 characters');
  return value.trim();
}
class TaskStore {
  #tasks = new Map();
  create(actor, {title, assigneeId}) {
    requireActor(actor);
    if (actor.role !== 'admin') throw new Error('Forbidden');
    if (typeof assigneeId !== 'string' || !assigneeId.trim()) throw new Error('Assignee required');
    const task = {id: randomUUID(), title: titleOf(title), assigneeId, status:'todo'};
    this.#tasks.set(task.id, task);
    return {...task};
  }
  list(actor) {
    requireActor(actor);
    return [...this.#tasks.values()].filter(task => actor.role === 'admin' || task.assigneeId === actor.id).map(task => ({...task}));
  }
  updateStatus(actor, id, status) {
    requireActor(actor);
    const task = this.#tasks.get(id);
    if (!task || (actor.role !== 'admin' && task.assigneeId !== actor.id)) throw new Error('Task unavailable');
    if (!statuses.has(status)) throw new Error('Invalid status');
    task.status = status;
    return {...task};
  }
}
module.exports = {TaskStore};
