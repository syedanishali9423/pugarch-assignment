"""Day 2 Python exercises: collections, lambda, comprehensions, OOP, exceptions, files."""
from collections import Counter

squares = [x * x for x in range(1, 11)]
evens = list(filter(lambda x: x % 2 == 0, squares))
word_count = Counter("the quick brown fox jumps over the lazy dog the end".split())

class Person:
    def __init__(self, name, age):
        self._name, self._age = name, age          # encapsulation (protected)
    @property
    def name(self): return self._name
    def describe(self): return f"{self._name} ({self._age})"

class Student(Person):                              # inheritance
    def __init__(self, name, age, marks):
        super().__init__(name, age); self.marks = marks
    def average(self): return sum(self.marks) / len(self.marks)
    def describe(self): return f"{super().describe()} avg={self.average():.1f}"

def safe_divide(a, b):
    try: return a / b
    except ZeroDivisionError: return None
    finally: pass

def write_read(path="demo.txt"):
    with open(path, "w") as f: f.write("hello\nworld\n")
    with open(path) as f: return f.read().splitlines()

if __name__ == "__main__":
    print(squares, evens, word_count.most_common(2))
    print(Student("Asha", 21, [80, 90, 70]).describe())
    print(safe_divide(4, 0), write_read())
