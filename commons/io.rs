use std::fs;

pub fn read_lines(path: &str) -> Vec<String> {
    let data = fs::read_to_string(path).expect("Failed to read file");
    data.lines().map(str::to_string).collect()
}
