using Printf
using Test

u(n) = (2n + 1) / (n + 3)

"""
    rang(ε)

Le plus petit entier n ≥ 0 tel que |u(n) - 2| ≤ ε, pour ε > 0.
"""
function rang(ε)
    # à compléter
    return missing
end;

@testset "rang" begin
    @test rang(1) == 2
    @test rang(1/2) == 7
    @test rang(1/4) == 17
end;

let v = 0.0
    for n in 0:10
        @printf("n = %2d   2 - u_n = %.2e\n", n, 2 - v)
        v = sqrt(2 + v)
    end
end
