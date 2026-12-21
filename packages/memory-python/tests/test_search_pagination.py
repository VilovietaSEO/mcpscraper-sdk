import pytest
from pydantic import ValidationError

from mcpscraper_memory.mcp_models.search_serp import SearchSerpInput


def test_google_search_page_limits():
    for pages in range(1, 11):
        assert SearchSerpInput(query="California trails", pages=pages).pages == pages
    for pages in (0, 11):
        with pytest.raises(ValidationError):
            SearchSerpInput(query="California trails", pages=pages)
