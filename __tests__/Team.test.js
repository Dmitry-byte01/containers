import Team from '../src/Team.js';
import Character from '../src/Character.js';

describe('Team class', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = new Character('Лучник', 'Bowman');
    character2 = new Character('Мечник', 'Swordsman');
    character3 = new Character('Маг', 'Magician');
  });

  test('should create empty team', () => {
    expect(team.members.size).toBe(0);
  });

  test('should add character to team', () => {
    team.add(character1);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('should throw error when adding duplicate character', () => {
    team.add(character1);
    expect(() => {
      team.add(character1);
    }).toThrow('Такой персонаж уже существует в команде');
  });

  test('should add multiple characters with addAll', () => {
    team.addAll(character1, character2, character3);
    expect(team.members.size).toBe(3);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.has(character2)).toBe(true);
    expect(team.members.has(character3)).toBe(true);
  });

  test('addAll should not throw error on duplicates', () => {
    team.addAll(character1, character2, character1, character3);
    expect(team.members.size).toBe(3);
  });

  test('toArray should convert Set to Array', () => {
    team.addAll(character1, character2);
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(2);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
  });

  test('toArray should return empty array for empty team', () => {
    const array = team.toArray();
    expect(array).toEqual([]);
  });
});
