/**
 * Valid Anagram
 *
 * Return true if `t` is an anagram of `s`. Assume only lowercase a-z (extend
 * if asked). For full unicode, switch to a Map<string, number>.
 *
 * Time:  O(n)
 * Space: O(1) — fixed 26-slot counter
 */
export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const counts = new Array<number>(26).fill(0);
  const codeA = "a".charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    counts[s.charCodeAt(i) - codeA]!++;
    counts[t.charCodeAt(i) - codeA]!--;
  }

  return counts.every((c) => c === 0);
}
