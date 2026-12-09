
export function bubbleSort(
    array: number[],
    ascending: boolean = true
): number[] {
    const result = [...array];

    for (let i = 0; i < result.length; i++) {
        let swapped = false;

        for (let j = 0; j < result.length - i - 1; j++) {
            if (
                ascending
                    ? result[j] > result[j + 1]
                    : result[j] < result[j + 1]
            ) {
                [result[j], result[j + 1]] =
                    [result[j + 1], result[j]];

                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return result;
}
