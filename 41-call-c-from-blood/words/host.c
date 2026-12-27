#include <stdio.h>
#include <string.h>
#include "words.h"

int main(void) {
    const char *text = "C and Blood are friends";
    unsigned long long n = words_count((const uint8_t *)text, strlen(text));
    printf("%llu words\n", n);
    return 0;
}
