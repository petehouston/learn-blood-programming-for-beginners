#include <ctype.h>
#include <stddef.h>

double nums_average(const int *values, size_t n) {
    double sum = 0;
    for (size_t i = 0; i < n; i++) sum += values[i];
    return n > 0 ? sum / (double)n : 0;
}

void nums_shout(char *text, size_t n) {
    for (size_t i = 0; i < n; i++) text[i] = (char)toupper((unsigned char)text[i]);
}
