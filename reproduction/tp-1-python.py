import math

def u(n):
    return (2 * n + 1) / (n + 3)

def rang(eps):
    """Le plus petit entier n >= 0 tel que |u(n) - 2| <= eps.

    On suppose eps > 0.
    """
    # à compléter
    return None

assert rang(1) == 2
assert rang(1/2) == 7
assert rang(1/4) == 17
print("rang : les trois valeurs sont bonnes")

v = 0.0
for n in range(11):
    print(f"n = {n:2d}   2 - u_n = {2 - v:.2e}")
    v = math.sqrt(2 + v)
